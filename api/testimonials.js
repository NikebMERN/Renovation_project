function emptyPayload(res) {
  res.setHeader(
    "Cache-Control",
    "public, s-maxage=3600, stale-while-revalidate=86400",
  );
  res.status(200).json({ items: [], overallRating: null, totalReviews: 0 });
}

function clampRating(value) {
  const rating = Number(value);
  if (!Number.isFinite(rating)) return 5;
  return Math.max(1, Math.min(5, Math.round(rating)));
}

async function fetchGoogle(apiKey, placeId) {
  const response = await fetch(
    `https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}`,
    {
      headers: {
        "X-Goog-Api-Key": apiKey,
        "X-Goog-FieldMask": "rating,userRatingCount,reviews",
      },
    },
  );
  if (!response.ok) {
    return { items: [], overallRating: null, totalReviews: null };
  }
  const data = await response.json();
  const items = Array.isArray(data.reviews)
    ? data.reviews.map((review) => ({
        name: review.authorAttribution?.displayName || "Google reviewer",
        service: "",
        rating: clampRating(review.rating),
        text: review.text?.text || "",
        source: "google",
        date: review.publishTime || "",
      }))
    : [];
  return {
    items: items.filter((item) => item.text),
    overallRating: Number.isFinite(Number(data.rating)) ? Number(data.rating) : null,
    totalReviews: Number.isFinite(Number(data.userRatingCount))
      ? Number(data.userRatingCount)
      : null,
  };
}

function isApproved(value) {
  return String(value || "").trim().toUpperCase() === "TRUE";
}

async function fetchSheet(apiKey, sheetId, range) {
  const url = `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(sheetId)}/values/${encodeURIComponent(range)}?key=${encodeURIComponent(apiKey)}`;
  const response = await fetch(url);
  if (!response.ok) {
    return { items: [], overallRating: null, totalReviews: null };
  }
  const data = await response.json();
  const rows = Array.isArray(data.values) ? data.values : [];
  const items = rows
    .filter((row) => row && String(row[0] || "").trim().toLowerCase() !== "timestamp")
    .filter((row) => isApproved(row[5]))
    .map((row) => ({
      name: String(row[1] || "Client").trim(),
      service: String(row[2] || "").trim(),
      rating: clampRating(row[3]),
      text: String(row[4] || "").trim(),
      source: "form",
      date: String(row[0] || "").trim(),
    }))
    .filter((item) => item.text);
  return { items, overallRating: null, totalReviews: null };
}

export default async function handler(req, res) {
  try {
    const source = String(req.query?.source || "");
    if (source !== "google" && source !== "form" && source !== "both") {
      emptyPayload(res);
      return;
    }

    const apiKey = process.env.GOOGLE_API_KEY;
    const placeId = process.env.GOOGLE_PLACE_ID;
    const sheetId = process.env.GOOGLE_SHEET_ID;
    const range = process.env.GOOGLE_SHEET_RANGE || "Sheet1!A:F";

    if (!apiKey) {
      emptyPayload(res);
      return;
    }

    let google = { items: [], overallRating: null, totalReviews: null };
    let form = { items: [], overallRating: null, totalReviews: null };

    if ((source === "google" || source === "both") && placeId) {
      try {
        google = await fetchGoogle(apiKey, placeId);
      } catch {
        google = { items: [], overallRating: null, totalReviews: null };
      }
    }

    if ((source === "form" || source === "both") && sheetId) {
      try {
        form = await fetchSheet(apiKey, sheetId, range);
      } catch {
        form = { items: [], overallRating: null, totalReviews: null };
      }
    }

    const items =
      source === "google" ? google.items : source === "form" ? form.items : google.items.concat(form.items);

    res.setHeader(
      "Cache-Control",
      "public, s-maxage=3600, stale-while-revalidate=86400",
    );
    res.status(200).json({
      items,
      overallRating: source === "form" ? null : google.overallRating,
      totalReviews: source === "form" ? null : google.totalReviews,
    });
  } catch {
    emptyPayload(res);
  }
}

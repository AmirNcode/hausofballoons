const CONTACTS = {
  toronto: {
    label: "Toronto",
    display: "+1 (647) 549-0237",
    tel: "+16475490237",
  },
  vancouver: {
    label: "Vancouver",
    display: "+1 (778) 889-6444",
    tel: "+17788896444",
  },
};

export default async function handler(request) {
  if (request.method !== "GET") {
    return Response.json({ error: "Method not allowed" }, {
      status: 405,
      headers: { Allow: "GET" },
    });
  }

  const { searchParams } = new URL(request.url);
  const contact = CONTACTS[searchParams.get("location")];

  if (!contact) {
    return Response.json({ error: "Unknown location" }, { status: 400 });
  }

  return Response.json(contact, {
    headers: {
      "Cache-Control": "private, no-store",
    },
  });
}

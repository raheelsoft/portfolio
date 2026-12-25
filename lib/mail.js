// Shared by the serverless functions: the site owner's details and HTML escaping.
export const owner = {
  name: "Raheel Butt",
  email: process.env.OWNER_EMAIL || "buttraheel6@gmail.com",
};

export const escapeHtml = (value = "") =>
  String(value).replace(
    /[&<>"']/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]
  );

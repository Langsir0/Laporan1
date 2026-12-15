export const today = () => new Date().toISOString().slice(0, 10);

export const isValidDate = (s) =>
  /^\d{4}-\d{2}-\d{2}$/.test(s) && !isNaN(new Date(s + "T00:00:00").getTime());

export const formatDate = (iso) =>
  new Date(iso + "T00:00:00").toLocaleDateString("ms-MY", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

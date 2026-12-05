// Builds a correct URL for files in /public (works locally and on GitHub Pages)
export const asset = (path) => (path ? `${import.meta.env.BASE_URL}${path.replace(/^\//, "")}` : "");

// True if a value still contains placeholder text and should not be shown as fact
export const isPlaceholder = (v) => !v || /YOUR-|XXXXX|\[EDITABLE/i.test(v);

export const formatDate = (iso) =>
  new Date(iso + "T00:00:00").toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

export function groupMessagesByDate(messages = []) {
  if (!Array.isArray(messages)) return [];

  const groups = messages.reduce((acc, msg) => {
    const date = msg?.createdAt?.date || msg?.createdAt || null;
    if (!date) return acc;

    if (!acc[date]) acc[date] = [];
    acc[date].push(msg);
    return acc;
  }, {});

  return Object.entries(groups).map(([date, msgs]) => ({
    date,
    messages: msgs,
  }));

}

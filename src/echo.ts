import Echo from "laravel-echo";
import Pusher from "pusher-js";

window.Pusher = Pusher;

const echo = new Echo({
  broadcaster: "reverb",
  key: "rspcqi8dnk99kldrgo9c", // from .env
  wsHost: "127.0.0.1", // backend host
  wsPort: 8080,
  disableStats: true,
  cluster: "mt1",
  forceTLS: false,
  enabledTransports: ["ws"], // no polling
});

export default echo;

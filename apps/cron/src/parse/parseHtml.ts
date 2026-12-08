export const parseHTML = (html: string): "Online" | "Offline" => {
  let status: "Online" | "Offline" = "Offline";

  const rewriter = new HTMLRewriter().on("pws-status", {
    element(el) {
      if (el.getAttribute("data-status") === "connected") {
        status = "Online";
      }
    },
  });

  rewriter.transform(html);

  return status;
};

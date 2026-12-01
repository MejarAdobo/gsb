export const parseHTML = (html: string) => {
  let status = "";

  new HTMLRewriter()
    .on(".dashboard__title div span:nth-of-type(2)", {
      text(chunk) {
        status += chunk.text;
      },
    })
    .transform(html);

  return status;
};

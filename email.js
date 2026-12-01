// The contact address is not written in the HTML, so simple email harvesters
// that do not run scripts never see it. In a browser it becomes a normal link.
const address = ["waif", "jendruch.sk"].join("@");

document.querySelectorAll("[data-email]").forEach((link) => {
  link.href = "mailto:" + address;
  link.textContent = link.textContent.replace("waif [at] jendruch.sk", address);
});

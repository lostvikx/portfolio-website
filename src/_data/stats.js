import fs from "node:fs";

const projects = JSON.parse(
  fs.readFileSync(new URL("./projects.json", import.meta.url), "utf8")
);

export default function () {
  return {
    total: projects.length,
    liveDemos: projects.filter((p) => p.demo && p.demo.status === "live").length,
  };
}

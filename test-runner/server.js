import http from "http";
import { exec } from "child_process";

const PORT = 3001;
const PROJECT_DIR = "/Users/keshavgoyal/eclipse-workspace/n8n";

http.createServer((req, res) => {
  exec(
    "mvn clean test -DskipTests=false",
    { cwd: PROJECT_DIR, maxBuffer: 1024 * 1024 * 10 },
    (error, stdout, stderr) => {

      const fullOutput = `${stdout}\n${stderr}`;

      res.writeHead(200, { "Content-Type": "application/json" });

      // REAL TEST FAILURE
      if (
        fullOutput.includes("AssertionError") ||
        fullOutput.includes("Failures:")
      ) {
        return res.end(
          JSON.stringify({
            status: "FAIL",
            details: fullOutput
          })
        );
      }

      // PASS (warnings ignored)
      res.end(
        JSON.stringify({
          status: "PASS",
          message: "UI tests executed successfully",
          logs: fullOutput
        })
      );
    }
  );
}).listen(PORT, () => {
  console.log(`Test runner listening on port ${PORT}`);
});


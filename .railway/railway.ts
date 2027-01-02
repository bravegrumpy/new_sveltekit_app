import { defineRailway, github, project, service, postgres } from "railway/iac";

export default defineRailway(() => {
  const new_sveltekit_app = service("new_sveltekit_app", {
    source: github("bravegrumpy/new_sveltekit_app", { branch: "main", checkSuites: true }),
    
    build: { buildEnvironment: "V3", builder: "RAILPACK" },
    replicas: { "us-east4-eqdc4a": 1 },
    domains: ["new-svelte.experiments.bravegrumpy.com"],
    networking: { privateNetworkEndpoint: "newsveltekitapp" },
    env: {
      TESTVAR: "HELLO",
      NODE_ENV: "production",
      RAILPACK_NODE_VERSION: "26"
    }
  });

  const db = postgres("my_database")

  return project("adventurous-education", {
    variables: { managed: true },
    resources: [new_sveltekit_app, db],
  });
});

import { defineRailway, project, github, service, postgres } from "railway/iac";

export default defineRailway(() => {
    const db = postgres("postgres");
    const source = github("bravegrumpy/new_sveltekit_app", {
        branch: "main",
        checkSuites: true
    });
    const env = {
        TESTVAR: "HELLO",
        NODE_ENV: "production",
        RAILPACK_NODE_VERSION: "26",
        DATABASE_URL: db.env.DATABASE_URL
    }
    const new_sveltekit_app = service("new_sveltekit_app", {
        source: source,
        build: {
            buildEnvironment: "V3",
            builder: "RAILPACK"
        },
        replicas: { "us-east4-eqdc4a": 1 },
        domains: ["new-svelte.experiments.bravegrumpy.com"],
        networking: { privateNetworkEndpoint: "newsveltekitapp"},
        env
    })
    return project("adventurous-education", {
        variables: { managed: true},
        resources: [new_sveltekit_app, db]
    });
});
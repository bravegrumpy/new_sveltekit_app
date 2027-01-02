<script lang="ts">
    import { TESTVAR } from "$app/env/public"
	import { process } from "zod/v4/core";
</script>
<h1>Welcome to SvelteKit</h1>
<p>Visit <a href="https://svelte.dev/docs/kit">svelte.dev/docs/kit</a> to read the documentation</p>

<p>This is our test variable: { TESTVAR } </p>
<p>{process.env.RAILWAY_PROJECT_NAME}</p>
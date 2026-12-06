<script>
	import { f1LiveData } from '#lib/f1LiveData.svelte.js';
    import { Tabs, TabItem } from 'flowbite-svelte';
	import JsonInspector from '#lib/components/common/JsonInspector.svelte';

</script>

<div class="mx-auto max-w-7xl px-4 py-4 sm:px-4 lg:px-4">
	<Tabs tabStyle="underline">

		<TabItem title="Driver List">
			<div class="mt-4">
				<JsonInspector data={f1LiveData.driverList} name="Driver List" />
			</div>
		</TabItem>
	</Tabs>
</div>

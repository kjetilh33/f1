<script>
	import { f1LiveData } from '#lib/f1LiveData.svelte.js';
    import { Tabs, TabItem } from 'flowbite-svelte';
	import JsonInspector from '#lib/components/common/JsonInspector.svelte';

</script>

<div class="mx-auto max-w-7xl px-4 py-4 sm:px-4 lg:px-4">
	<Tabs tabStyle="underline">
		<TabItem title="Session Status">
			<div class="mt-4">
				<JsonInspector data={f1LiveData.sessionStatus} name="Session Status" />
			</div>
		</TabItem>
		<TabItem title="Session Data">
			<div class="mt-4">
				<JsonInspector data={f1LiveData.sessionData} name="Session Data" />
			</div>
		</TabItem>
		<TabItem title="Driver List">
			<div class="mt-4">
				<JsonInspector data={f1LiveData.driverList} name="Driver List" />
			</div>
		</TabItem>
		<TabItem title="Race Control Messages">
			<div class="mt-4">
				<JsonInspector data={f1LiveData.raceControlMessages} name="Race Control Messages" />
			</div>
		</TabItem>
		<TabItem title="Track Status">
			<div class="mt-4">
				<JsonInspector data={f1LiveData.trackStatus} name="Track Status" />
			</div>
		</TabItem>
		<TabItem title="Timing Data">
			<div class="mt-4">
				<JsonInspector data={f1LiveData.timingData} name="Timings Data" />
			</div>
		</TabItem>
	</Tabs>
</div>

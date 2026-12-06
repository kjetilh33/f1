<script>
  import JsonInspector from './JsonInspector.svelte';
  import { SvelteDate } from 'svelte/reactivity';

  let { data, name = 'root', depth = 0, seen = new Set() } = $props();

  // Auto-expand the root and first level by default
  let expanded = $state(depth < 2);

  /**
   * 
   * @param {any} val
   * @returns {string}
   */
  const getType = (val) => {
    if (val === null) return 'null';
    if (Array.isArray(val)) return 'array';
    if (val instanceof Date) return 'date';
    if (val instanceof SvelteDate) return 'date';
    return typeof val;
  };

  let type = $derived(getType(data));
  let isExpandable = $derived(type === 'object' || type === 'array');
  let isCircular = $derived(isExpandable && data !== null && seen.has(data));

  /**
   * Creates a set of seen objects for the child nodes.
   * @param {any} currentData
   * @param {Set<any>} parentSeen
   * @returns {Set<any>}
   */
  function createChildSeen(currentData, parentSeen) {
    const branchSeen = new Set(parentSeen);
    if (typeof currentData === 'object' && currentData !== null) {
      branchSeen.add(currentData);
    }
    return branchSeen;
  }

  let currentSeen = $derived(depth === 0 ? new Set() : seen);
  let childSeen = $derived(createChildSeen(data, currentSeen));
  let entries = $derived(isExpandable && !isCircular ? Object.entries(data) : []);

  function toggle() {
    if (isExpandable && !isCircular) {
      expanded = !expanded;
    }
  }
</script>

<div class="json-node" style="--depth: {depth}">
  <div class="row" class:clickable={isExpandable && !isCircular} onclick={toggle}>
    {#if isExpandable && !isCircular}
      <span class="arrow">{expanded ? '▼' : '▶'}</span>
    {:else}
      <span class="spacer"></span>
    {/if}

    <span class="key">{name}:</span>

    {#if isCircular}
      <span class="circular">[Circular]</span>
    {:else if type === 'object'}
      <span class="bracket">{expanded ? '{' : `{ ... } (${entries.length})`}</span>
    {:else if type === 'array'}
      <span class="bracket">{expanded ? '[' : `[ ... ] (${entries.length})`}</span>
    {:else if type === 'string'}
      <span class="string">"{data}"</span>
    {:else if type === 'number'}
      <span class="number">{data}</span>
    {:else if type === 'boolean'}
      <span class="boolean">{data}</span>
    {:else if type === 'date'}
      <span class="string">{data.toISOString()}</span>
    {:else if type === 'null'}
      <span class="null">null</span>
    {:else if type === 'undefined'}
      <span class="undefined">undefined</span>
    {:else}
      <span class="other">{String(data)}</span>
    {/if}
  </div>

  {#if isExpandable && expanded && !isCircular}
    <div class="children">
      {#each entries as [key, value]}
        <JsonInspector 
          data={value} 
          name={key} 
          depth={depth + 1} 
          seen={childSeen} 
        />
      {/each}
    </div>
    <div class="closing-bracket">
      {type === 'array' ? ']' : '}'}
    </div>
  {/if}
</div>

<style>
  .json-node {
    font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
    font-size: 13px;
    line-height: 1.5;
    color: #d4d4d4;
    background-color: #1e1e1e;
    padding-left: calc(var(--depth) * 14px);
  }

  .json-node[style*="--depth: 0"] {
    padding: 12px;
    border-radius: 6px;
    overflow-x: auto;
    border: 1px solid #333;
  }

  .row {
    display: flex;
    align-items: baseline;
    gap: 6px;
    white-space: nowrap;
  }

  .clickable {
    cursor: pointer;
    user-select: none;
  }

  .clickable:hover {
    background-color: rgba(255, 255, 255, 0.06);
    border-radius: 3px;
  }

  .arrow {
    font-size: 9px;
    width: 12px;
    color: #858585;
    display: inline-block;
  }

  .spacer {
    width: 12px;
    display: inline-block;
  }

  .key { color: #9cdcfe; }
  .string { color: #ce9178; }
  .number { color: #b5cea8; }
  .boolean { color: #569cd6; }
  .null, .undefined { color: #808080; font-style: italic; }
  .circular { color: #f44747; font-weight: bold; }
  .bracket, .closing-bracket { color: #ffd700; }

  .closing-bracket {
    padding-left: 18px;
  }
</style>

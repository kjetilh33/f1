import { toCamelKeys } from '../utils.js';
import { SvelteDate } from 'svelte/reactivity';

export class DriverList {
	/**  
	 * @typedef {Object} DriverListRecord
	 * @property {SvelteDate} updatedTimestamp - ISO 8601 timestamp of the last update
	 * @property {number} sessionId - Unique identifier for the current session
	 * @property {Record<string, DriverRecord>} drivers - A record of driver data keyed by driver ID
	*/
	#driverList = $state({
		updatedTimestamp: new SvelteDate(),
		sessionId: 0,
		drivers: {}
	});

	get driverList() {
		return this.#driverList;
	}

	clear() {
		this.#driverList = {
			updatedTimestamp: new SvelteDate(),
			sessionId: 0,
			drivers: {}
		};
	}

	/**
	 * @param {Record<string, any>} initialData
	 */
	initializeData(initialData) {
		if (!initialData || typeof initialData !== 'object') {
			return;
		}

		/** @type {Record<string, DriverRecord>} */
		const parsed = {};
		for (const [key, driver] of Object.entries(initialData.message)) {
			if (key === '_kf') continue;
			parsed[key] = this.#normalizeInitialDriverRecord(driver);
		}

		this.#driverList = { 
			updatedTimestamp: new SvelteDate(initialData.updatedTimestamp) || new SvelteDate(),
			sessionId: initialData.sessionId || 0, 
			drivers: parsed 
		};
	}

	/**
	 * Update driver list from live stream tick
	 * @param {LiveTimingRecord} messageContainer
	 */
	update(messageContainer) {
		if (messageContainer.category === 'DriverList' && messageContainer.message) {
			const lines = messageContainer.message;

			/** @type {Record<string, DriverRecord>} */
			const updated = { ...this.#driverList.drivers };
			
			for (const [key, driver] of Object.entries(lines)) {
				if (key === '_kf') continue;
				updated[key] = {
					...updated[key],
					...toCamelKeys(driver)
				};
			}
			this.#driverList.drivers = updated;
			this.#driverList.updatedTimestamp.setDate(SvelteDate.now());
		}
	}

	/**
	 * Helper to normalize raw driver payloads (PascalCase or camelCase)
	 * @param {Record<string, any>} raw
	 * @returns {DriverRecord}
	 */
	#normalizeInitialDriverRecord(raw) {
		return {
			racingNumber: raw.RacingNumber || raw.racingNumber || '',
			tla: raw.Tla || raw.tla || '',
			fullName: raw.FullName || raw.fullName || '',
			firstName: raw.FirstName || raw.firstName || '',
			lastName: raw.LastName || raw.lastName || '',
			broadcastName: raw.BroadcastName || raw.broadcastName || '',
			teamName: raw.TeamName || raw.teamName || 'Unknown Team',
			teamColour: raw.TeamColour || raw.teamColour || '808080',
			headshotUrl: raw.HeadshotUrl || raw.headshotUrl || '',
			line: raw.Line || raw.line || '99',
			reference: raw.Reference || raw.reference || '',
			publicIdRight: raw.PublicIdRight || raw.publicIdRight || ''
		};
	}
}

import type {
	IDataObject,
	IExecuteFunctions,
	INodeExecutionData,
	INodeType,
	INodeTypeDescription,
} from 'n8n-workflow';
import { NodeApiError, NodeConnectionTypes } from 'n8n-workflow';

import { descriptions } from './descriptions';
import { cloroApiRequest, getCountries, getModels } from './GenericFunctions';

export class Cloro implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Cloro',
		name: 'cloro',
		icon: {
			light: 'file:cloro.light.svg',
			dark: 'file:cloro.dark.svg',
		},
		group: ['transform'],
		version: [1, 2],
		subtitle: '={{$parameter["operation"]}}',
		description: 'cloro is the API for AI answers. Get answers, sources and citations as structured data.',
		defaults: {
			name: 'Cloro',
		},
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'cloroApi',
				required: true,
			},
		],
		properties: descriptions,
	};

	methods = {
		loadOptions: {
			getCountries,
			getModels,
		},
	};

	async execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]> {
		const items = this.getInputData();
		const returnData: INodeExecutionData[] = [];

		const version = this.getNode().typeVersion;

		// Version 1 selects the engine via a provider dropdown; version 2
		// models each engine as its own resource, plus country/task utilities.
		let provider = '';
		let operation: string;

		if (version >= 2) {
			const resource = this.getNodeParameter('resource', 0) as string;
			const v2Operation = this.getNodeParameter('operation', 0) as string;

			if (resource === 'country') {
				operation = 'getCountries';
			} else if (resource === 'task') {
				operation = 'getTaskStatus';
			} else {
				provider = resource;
				operation = v2Operation;
			}
		} else {
			provider = this.getNodeParameter('provider', 0) as string;
			operation = this.getNodeParameter('operation', 0) as string;
		}

		let response;

		for (let i = 0; i < items.length; i++) {
			try {
				if (operation === 'monitor') {
					const body: IDataObject = {};
					const include: IDataObject = {};

					if (provider === 'google') {
						// Google Search uses 'query' instead of 'prompt'
						const query = this.getNodeParameter('query', i) as string;
						body.query = query;

						const country = this.getNodeParameter('country', i) as string;
						if (country) {
							body.country = country;
						}

						// Google Search-specific parameters. `location` and `uule`
						// are mutually exclusive; send whichever the user filled.
						const location = this.getNodeParameter('location', i, '') as string;
						if (location) {
							body.location = location;
						}

						const uule = this.getNodeParameter('uule', i, '') as string;
						if (uule) {
							body.uule = uule;
						}

						const device = this.getNodeParameter('device', i) as string;
						if (device) {
							body.device = device;
						}

						const pages = this.getNodeParameter('pages', i) as number;
						if (pages) {
							body.pages = pages;
						}

						// The field shows only for a phone device. The API returns
						// a 400 error for infiniteScroll on desktop.
						const infiniteScroll = this.getNodeParameter(
							'infiniteScroll',
							i,
							false,
						) as boolean;
						if (infiniteScroll) {
							body.infiniteScroll = true;
						}

						// Google Search supports include.html
						const includeHtml = this.getNodeParameter('includeHtml', i) as boolean;
						if (includeHtml) {
							include.html = true;
						}

						// AI Overview markdown is nested: the API drops a top-level
						// include.markdown on Google Search
						const includeAiOverview = this.getNodeParameter(
							'includeAiOverview',
							i,
						) as boolean;
						const includeMarkdown = this.getNodeParameter(
							'includeMarkdown',
							i,
							false,
						) as boolean;
						if (includeAiOverview) {
							include.aioverview = includeMarkdown ? { markdown: true } : true;
						}
					} else if (provider === 'bing') {
						// Bing Search uses 'query' and requires 'country'. The country
						// sets the Bing market.
						const query = this.getNodeParameter('query', i) as string;
						body.query = query;

						const country = this.getNodeParameter('country', i) as string;
						body.country = country;

						const pages = this.getNodeParameter('pages', i) as number;
						if (pages) {
							body.pages = pages;
						}

						const first = this.getNodeParameter('first', i) as number;
						if (first) {
							body.first = first;
						}

						const includeHtml = this.getNodeParameter('includeHtml', i) as boolean;
						if (includeHtml) {
							include.html = true;
						}

						// As on Google Search, the AI Overview markdown is nested
						const includeAiOverview = this.getNodeParameter(
							'includeAiOverview',
							i,
						) as boolean;
						const includeMarkdown = this.getNodeParameter(
							'includeMarkdown',
							i,
							false,
						) as boolean;
						if (includeAiOverview) {
							include.aioverview = includeMarkdown ? { markdown: true } : true;
						}
					} else if (provider === 'googleNews') {
						// Google News uses 'query' and requires 'country'
						const query = this.getNodeParameter('query', i) as string;
						body.query = query;

						const country = this.getNodeParameter('country', i) as string;
						body.country = country;

						const device = this.getNodeParameter('device', i) as string;
						if (device) {
							body.device = device;
						}

						const pages = this.getNodeParameter('pages', i) as number;
						if (pages) {
							body.pages = pages;
						}

						// Google News supports include.html only
						const includeHtml = this.getNodeParameter('includeHtml', i) as boolean;
						if (includeHtml) {
							include.html = true;
						}
					} else {
						// All other providers use 'prompt'
						const prompt = this.getNodeParameter('prompt', i) as string;
						body.prompt = prompt;

						const country = this.getNodeParameter('country', i) as string;
						if (country) {
							body.country = country;
						}

						// All providers support include.html
						const includeHtml = this.getNodeParameter('includeHtml', i) as boolean;
						if (includeHtml) {
							include.html = true;
						}

						// Only AI-based providers support markdown
						const markdownProviders = [
							'bingAimode',
							'metaAi',
							'chatgpt',
							'gemini',
							'aimode',
							'google',
						];
						if (markdownProviders.includes(provider)) {
							const includeMarkdown = this.getNodeParameter(
								'includeMarkdown',
								i,
								false,
							) as boolean;
							if (includeMarkdown) {
								include.markdown = true;
							}
						}

						// Only ChatGPT supports raw response and search queries
						if (provider === 'chatgpt') {
							const includeRawResponse = this.getNodeParameter(
								'includeRawResponse',
								i,
							) as boolean;
							const includeSearchQueries = this.getNodeParameter(
								'includeSearchQueries',
								i,
							) as boolean;

							if (includeRawResponse) {
								include.rawResponse = true;
							}
							if (includeSearchQueries) {
								include.searchQueries = true;
							}
						}
					}

					if (Object.keys(include).length > 0) {
						body.include = include;
					}

					const endpoint =
						provider === 'googleNews'
							? '/v1/monitor/google/news'
							: provider === 'bingAimode'
								? '/v1/monitor/bing/aimode'
								: provider === 'metaAi'
									? '/v1/monitor/meta-ai'
									: `/v1/monitor/${provider}`;

					response = await cloroApiRequest.call(this, 'POST', endpoint, body);
				} else if (operation === 'getCountries') {
					const qs: IDataObject = {};
					const filterByModel = this.getNodeParameter('filterByModel', i) as string;

					if (filterByModel) {
						qs.model = filterByModel;
					}

					response = await cloroApiRequest.call(this, 'GET', '/v1/countries', {}, qs);
				} else if (operation === 'getTaskStatus') {
					const taskId = this.getNodeParameter('taskId', i) as string;

					response = await cloroApiRequest.call(this, 'GET', `/v1/async/task/${taskId}`);
				}

				returnData.push({
					json: response as IDataObject,
					pairedItem: { item: i },
				});
			} catch (error) {
				if (this.continueOnFail()) {
					returnData.push({
						json: {
							error: error instanceof Error ? error.message : String(error),
						},
						pairedItem: { item: i },
					});
					continue;
				}
				throw new NodeApiError(this.getNode(), error);
			}
		}

		return [returnData];
	}
}

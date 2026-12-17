import type { INodeProperties } from 'n8n-workflow';

// ----------------------------------------------------------------------
// typeVersion 1 — single "Data Extraction" resource with a provider
// dropdown. Kept intact so saved workflows keep running unchanged.
// ----------------------------------------------------------------------
const v1Descriptions: INodeProperties[] = [
	{
		displayName: 'Resource',
		name: 'resource',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: {
				'@version': [1],
			},
		},
		options: [
			{
				name: 'Data Extraction',
				value: 'dataExtraction',
			},
		],
		default: 'dataExtraction',
	},
	{
		displayName: 'Provider',
		name: 'provider',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: {
				'@version': [1],
				resource: ['dataExtraction'],
				operation: ['monitor'],
			},
		},
		options: [
			{
				name: 'ChatGPT',
				value: 'chatgpt',
			},
			{
				name: 'Google AI Mode',
				value: 'aimode',
			},
			{
				name: 'Google Gemini',
				value: 'gemini',
			},
			{
				name: 'Google Search',
				value: 'google',
			},
		],
		default: 'chatgpt',
	},
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: {
				'@version': [1],
				resource: ['dataExtraction'],
			},
		},
		options: [
			{
				name: 'Get Countries',
				value: 'getCountries',
				description: 'Get list of supported countries',
				action: 'Get list of supported countries',
			},
			{
				name: 'Get Task Status',
				value: 'getTaskStatus',
				description: 'Get the status of a task',
				action: 'Get the status of a task',
			},
			{
				name: 'Monitor',
				value: 'monitor',
				description: 'Extract structured data from provider',
				action: 'Extract structured data from provider',
			},
		],
		default: 'monitor',
	},
	// ----------------------------------------------------------------------
	//                                monitor
	// ----------------------------------------------------------------------
	{
		displayName: 'Query',
		name: 'query',
		type: 'string',
		typeOptions: {
			rows: 4,
		},
		default: '',
		required: true,
		displayOptions: {
			show: {
				'@version': [1],
				resource: ['dataExtraction'],
				operation: ['monitor'],
				provider: ['google'],
			},
		},
	},
	{
		displayName: 'Prompt',
		name: 'prompt',
		type: 'string',
		typeOptions: {
			rows: 4,
		},
		default: '',
		required: true,
		displayOptions: {
			show: {
				'@version': [1],
				resource: ['dataExtraction'],
				operation: ['monitor'],
				provider: ['chatgpt', 'gemini', 'aimode'],
			},
		},
	},
	{
		displayName: 'Country Code Name or ID',
		name: 'country',
		type: 'options',
		description: 'Choose from the list, or specify an ID using an <a href="https://docs.n8n.io/code/expressions/">expression</a>',
		typeOptions: {
			loadOptionsMethod: 'getCountries',
		},
		default: '',
		displayOptions: {
			show: {
				'@version': [1],
				resource: ['dataExtraction'],
				operation: ['monitor'],
			},
		},
	},
	{
		displayName: 'Location',
		name: 'location',
		type: 'string',
		default: '',
		description: 'Google canonical location name for sub-country targeting (e.g., "New York,New York,United States"). Mutually exclusive with UULE.',
		displayOptions: {
			show: {
				'@version': [1],
				resource: ['dataExtraction'],
				operation: ['monitor'],
				provider: ['google'],
			},
		},
	},
	{
		displayName: 'UULE',
		name: 'uule',
		type: 'string',
		default: '',
		description: 'Pre-encoded Google UULE string for sub-country targeting. Mutually exclusive with Location.',
		displayOptions: {
			show: {
				'@version': [1],
				resource: ['dataExtraction'],
				operation: ['monitor'],
				provider: ['google'],
			},
		},
	},
	{
		displayName: 'Device',
		name: 'device',
		type: 'options',
		default: 'desktop',
		description: 'Device type for search results. Mobile is the same as Android.',
		options: [
			{
				name: 'Android',
				value: 'android',
			},
			{
				name: 'Desktop',
				value: 'desktop',
			},
			{
				name: 'iOS',
				value: 'ios',
			},
			{
				name: 'Mobile',
				value: 'mobile',
			},
		],
		displayOptions: {
			show: {
				'@version': [1],
				resource: ['dataExtraction'],
				operation: ['monitor'],
				provider: ['google'],
			},
		},
	},
	{
		displayName: 'Number Of Pages',
		name: 'pages',
		type: 'number',
		default: 1,
		description: 'Number of result pages to fetch: 1-3, or up to 10 with Infinite Scroll on a phone. Google asks for sign-in on page 4 and later, so without Infinite Scroll a request for more than 3 pages returns a 400 error.',
		typeOptions: {
			minValue: 1,
			maxValue: 10,
		},
		displayOptions: {
			show: {
				'@version': [1],
				resource: ['dataExtraction'],
				operation: ['monitor'],
				provider: ['google'],
			},
		},
	},
	{
		displayName: 'Infinite Scroll',
		name: 'infiniteScroll',
		type: 'boolean',
		default: false,
		description:
			'Whether to load pages 2 to Number of Pages below page 1, as Google\'s phone page does when you press "More search results", and return them as one page. This is the only way to get results past page 3. Every result has page 1 and the position counts on from 1. It costs the same as the same number of pages.',
		displayOptions: {
			show: {
				'@version': [1],
				resource: ['dataExtraction'],
				operation: ['monitor'],
				provider: ['google'],
				device: ['mobile', 'ios', 'android'],
			},
		},
	},
	{
		displayName: 'Include Raw HTML',
		name: 'includeHtml',
		type: 'boolean',
		default: false,
		description: 'Whether to include raw HTML content from the response',
		displayOptions: {
			show: {
				'@version': [1],
				resource: ['dataExtraction'],
				operation: ['monitor'],
			},
		},
	},
	{
		displayName: 'Include AI Overview',
		name: 'includeAiOverview',
		type: 'boolean',
		default: false,
		description: 'Whether to include AI Overview data in the response',
		displayOptions: {
			show: {
				'@version': [1],
				resource: ['dataExtraction'],
				operation: ['monitor'],
				provider: ['google'],
			},
		},
	},
	{
		displayName: 'Include Markdown',
		name: 'includeMarkdown',
		type: 'boolean',
		default: false,
		description: 'Whether to include markdown-formatted response in the result',
		displayOptions: {
			show: {
				'@version': [1],
				resource: ['dataExtraction'],
				operation: ['monitor'],
				provider: ['chatgpt', 'gemini', 'aimode'],
			},
		},
	},
	{
		// Google Search sends markdown only inside include.aioverview, so the
		// toggle shows only when Include AI Overview is on
		displayName: 'Include Markdown',
		name: 'includeMarkdown',
		type: 'boolean',
		default: false,
		description: 'Whether to include the AI Overview as markdown in the result',
		displayOptions: {
			show: {
				'@version': [1],
				resource: ['dataExtraction'],
				operation: ['monitor'],
				provider: ['google'],
				includeAiOverview: [true],
			},
		},
	},
	{
		displayName: 'Include Raw Response',
		name: 'includeRawResponse',
		type: 'boolean',
		default: false,
		description: 'Whether to include raw streaming response payload',
		displayOptions: {
			show: {
				'@version': [1],
				resource: ['dataExtraction'],
				operation: ['monitor'],
				provider: ['chatgpt'],
			},
		},
	},
	{
		displayName: 'Include Query Fan-Out',
		name: 'includeSearchQueries',
		type: 'boolean',
		default: false,
		description: 'Whether to include the query fan-out used to generate the response',
		displayOptions: {
			show: {
				'@version': [1],
				resource: ['dataExtraction'],
				operation: ['monitor'],
				provider: ['chatgpt'],
			},
		},
	},
	// ----------------------------------------------------------------------
	//                            getCountries
	// ----------------------------------------------------------------------
	{
		displayName: 'Filter by Model Name or ID',
		name: 'filterByModel',
		type: 'options',
		description:
			'Choose from the list, or specify an ID using an <a href="https://docs.n8n.io/code/expressions/">expression</a>',
		typeOptions: {
			loadOptionsDependsOn: ['provider'],
			loadOptionsMethod: 'getModels',
		},
		default: '',
		displayOptions: {
			show: {
				'@version': [1],
				resource: ['dataExtraction'],
				operation: ['getCountries'],
			},
		},
	},
	// ----------------------------------------------------------------------
	//                            getTaskStatus
	// ----------------------------------------------------------------------
	{
		displayName: 'Task ID',
		name: 'taskId',
		type: 'string',
		default: '',
		required: true,
		displayOptions: {
			show: {
				'@version': [1],
				resource: ['dataExtraction'],
				operation: ['getTaskStatus'],
			},
		},
	},
];

// ----------------------------------------------------------------------
// typeVersion 2 — one resource per AI engine, each mapping to its own
// /v1/monitor/<engine> endpoint, plus Country and Task utility resources.
// ----------------------------------------------------------------------

// Engine resource values double as the /v1/monitor/<engine> path segment,
// except googleNews, which maps to /v1/monitor/google/news, and bingAimode,
// which maps to /v1/monitor/bing/aimode, and metaAi, which maps to
// /v1/monitor/meta-ai. The bing resource (Bing Search) maps to /v1/monitor/bing.
const promptEngines = ['aimode', 'bingAimode', 'chatgpt', 'gemini', 'metaAi'];
const allEngines = [...promptEngines, 'google'];

const v2Descriptions: INodeProperties[] = [
	{
		displayName: 'Resource',
		name: 'resource',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: {
				'@version': [2],
			},
		},
		options: [
			{
				name: 'Bing AI Mode',
				value: 'bingAimode',
			},
			{
				name: 'Bing Search',
				value: 'bing',
			},
			{
				name: 'ChatGPT',
				value: 'chatgpt',
			},
			{
				name: 'Country',
				value: 'country',
			},
			{
				name: 'Google AI Mode',
				value: 'aimode',
			},
			{
				name: 'Google Gemini',
				value: 'gemini',
			},
			{
				name: 'Google News Search',
				value: 'googleNews',
			},
			{
				name: 'Google Search',
				value: 'google',
			},
			{
				name: 'Meta AI',
				value: 'metaAi',
			},
			{
				name: 'Task',
				value: 'task',
			},
		],
		default: 'chatgpt',
	},
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: {
				'@version': [2],
				resource: ['chatgpt'],
			},
		},
		options: [
			{
				name: 'Monitor',
				value: 'monitor',
				description: 'Extract structured data from a ChatGPT response',
				action: 'Monitor chatgpt',
			},
		],
		default: 'monitor',
	},
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: {
				'@version': [2],
				resource: ['aimode'],
			},
		},
		options: [
			{
				name: 'Monitor',
				value: 'monitor',
				description: 'Extract structured data from a Google AI Mode response',
				action: 'Monitor google AI mode',
			},
		],
		default: 'monitor',
	},
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: {
				'@version': [2],
				resource: ['bingAimode'],
			},
		},
		options: [
			{
				name: 'Monitor',
				value: 'monitor',
				description: 'Extract structured data from a Bing AI Mode response',
				action: 'Monitor bing AI mode',
			},
		],
		default: 'monitor',
	},
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: {
				'@version': [2],
				resource: ['metaAi'],
			},
		},
		options: [
			{
				name: 'Monitor',
				value: 'monitor',
				description: 'Extract structured data from a Meta AI response',
				action: 'Monitor meta AI',
			},
		],
		default: 'monitor',
	},
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: {
				'@version': [2],
				resource: ['bing'],
			},
		},
		options: [
			{
				name: 'Monitor',
				value: 'monitor',
				description: 'Extract structured data from Bing Search results',
				action: 'Monitor bing search',
			},
		],
		default: 'monitor',
	},
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: {
				'@version': [2],
				resource: ['gemini'],
			},
		},
		options: [
			{
				name: 'Monitor',
				value: 'monitor',
				description: 'Extract structured data from a Google Gemini response',
				action: 'Monitor google gemini',
			},
		],
		default: 'monitor',
	},
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: {
				'@version': [2],
				resource: ['googleNews'],
			},
		},
		options: [
			{
				name: 'Monitor',
				value: 'monitor',
				description: 'Extract structured data from Google News results',
				action: 'Monitor google news',
			},
		],
		default: 'monitor',
	},
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: {
				'@version': [2],
				resource: ['google'],
			},
		},
		options: [
			{
				name: 'Monitor',
				value: 'monitor',
				description: 'Extract structured data from Google Search results',
				action: 'Monitor google search',
			},
		],
		default: 'monitor',
	},
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: {
				'@version': [2],
				resource: ['country'],
			},
		},
		options: [
			{
				name: 'Get Many',
				value: 'getMany',
				description: 'Get list of supported countries',
				action: 'Get many countries',
			},
		],
		default: 'getMany',
	},
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: {
				'@version': [2],
				resource: ['task'],
			},
		},
		options: [
			{
				name: 'Get Status',
				value: 'getStatus',
				description: 'Get the status of a task',
				action: 'Get task status',
			},
		],
		default: 'getStatus',
	},
	// ----------------------------------------------------------------------
	//                                monitor
	// ----------------------------------------------------------------------
	{
		displayName: 'Query',
		name: 'query',
		type: 'string',
		typeOptions: {
			rows: 4,
		},
		default: '',
		required: true,
		displayOptions: {
			show: {
				'@version': [2],
				resource: ['bing', 'google', 'googleNews'],
				operation: ['monitor'],
			},
		},
	},
	{
		displayName: 'Prompt',
		name: 'prompt',
		type: 'string',
		typeOptions: {
			rows: 4,
		},
		default: '',
		required: true,
		displayOptions: {
			show: {
				'@version': [2],
				resource: promptEngines,
				operation: ['monitor'],
			},
		},
	},
	{
		displayName: 'Country Code Name or ID',
		name: 'country',
		type: 'options',
		description: 'Choose from the list, or specify an ID using an <a href="https://docs.n8n.io/code/expressions/">expression</a>',
		typeOptions: {
			loadOptionsMethod: 'getCountries',
		},
		default: '',
		displayOptions: {
			show: {
				'@version': [2],
				resource: allEngines,
				operation: ['monitor'],
			},
		},
	},
	{
		displayName: 'Country Code Name or ID',
		name: 'country',
		type: 'options',
		description: 'Choose from the list, or specify an ID using an <a href="https://docs.n8n.io/code/expressions/">expression</a>',
		typeOptions: {
			loadOptionsMethod: 'getCountries',
		},
		default: '',
		required: true,
		displayOptions: {
			show: {
				'@version': [2],
				resource: ['bing', 'googleNews'],
				operation: ['monitor'],
			},
		},
	},
	{
		displayName: 'Location',
		name: 'location',
		type: 'string',
		default: '',
		description: 'Google canonical location name for sub-country targeting (e.g., "New York,New York,United States"). Mutually exclusive with UULE.',
		displayOptions: {
			show: {
				'@version': [2],
				resource: ['google'],
				operation: ['monitor'],
			},
		},
	},
	{
		displayName: 'UULE',
		name: 'uule',
		type: 'string',
		default: '',
		description: 'Pre-encoded Google UULE string for sub-country targeting. Mutually exclusive with Location.',
		displayOptions: {
			show: {
				'@version': [2],
				resource: ['google'],
				operation: ['monitor'],
			},
		},
	},
	{
		displayName: 'Device',
		name: 'device',
		type: 'options',
		default: 'desktop',
		description: 'Device type for search results. Mobile is the same as Android.',
		options: [
			{
				name: 'Android',
				value: 'android',
			},
			{
				name: 'Desktop',
				value: 'desktop',
			},
			{
				name: 'iOS',
				value: 'ios',
			},
			{
				name: 'Mobile',
				value: 'mobile',
			},
		],
		displayOptions: {
			show: {
				'@version': [2],
				resource: ['google', 'googleNews'],
				operation: ['monitor'],
			},
		},
	},
	{
		displayName: 'Number of Pages',
		name: 'pages',
		type: 'number',
		default: 1,
		description: 'Number of result pages to fetch: 1-3, or up to 10 with Infinite Scroll on a phone. Google asks for sign-in on page 4 and later, so without Infinite Scroll a request for more than 3 pages returns a 400 error.',
		typeOptions: {
			minValue: 1,
			maxValue: 10,
		},
		displayOptions: {
			show: {
				'@version': [2],
				resource: ['google'],
				operation: ['monitor'],
			},
		},
	},
	{
		displayName: 'Infinite Scroll',
		name: 'infiniteScroll',
		type: 'boolean',
		default: false,
		description:
			'Whether to load pages 2 to Number of Pages below page 1, as Google\'s phone page does when you press "More search results", and return them as one page. This is the only way to get results past page 3. Every result has page 1 and the position counts on from 1. It costs the same as the same number of pages.',
		displayOptions: {
			show: {
				'@version': [2],
				resource: ['google'],
				operation: ['monitor'],
				device: ['mobile', 'ios', 'android'],
			},
		},
	},
	{
		displayName: 'Number of Pages',
		name: 'pages',
		type: 'number',
		default: 1,
		description: 'Number of result pages to fetch (1-10)',
		typeOptions: {
			minValue: 1,
			maxValue: 10,
		},
		displayOptions: {
			show: {
				'@version': [2],
				resource: ['bing'],
				operation: ['monitor'],
			},
		},
	},
	{
		displayName: 'First Result',
		name: 'first',
		type: 'number',
		default: 1,
		description:
			'The result to start at. Bing shows no AI Overview when it is more than 1.',
		typeOptions: {
			minValue: 1,
		},
		displayOptions: {
			show: {
				'@version': [2],
				resource: ['bing'],
				operation: ['monitor'],
			},
		},
	},
	{
		displayName: 'Number of Pages',
		name: 'pages',
		type: 'number',
		default: 1,
		description: 'Number of news result pages to fetch (1-10)',
		typeOptions: {
			minValue: 1,
			maxValue: 10,
		},
		displayOptions: {
			show: {
				'@version': [2],
				resource: ['googleNews'],
				operation: ['monitor'],
			},
		},
	},
	{
		displayName: 'Include Raw HTML',
		name: 'includeHtml',
		type: 'boolean',
		default: false,
		description: 'Whether to include raw HTML content from the response',
		displayOptions: {
			show: {
				'@version': [2],
				resource: [...allEngines, 'bing', 'googleNews'],
				operation: ['monitor'],
			},
		},
	},
	{
		displayName: 'Include AI Overview',
		name: 'includeAiOverview',
		type: 'boolean',
		default: false,
		description: 'Whether to include AI Overview data in the response',
		displayOptions: {
			show: {
				'@version': [2],
				resource: ['bing', 'google'],
				operation: ['monitor'],
			},
		},
	},
	{
		displayName: 'Include Markdown',
		name: 'includeMarkdown',
		type: 'boolean',
		default: false,
		description: 'Whether to include markdown-formatted response in the result',
		displayOptions: {
			show: {
				'@version': [2],
				resource: promptEngines,
				operation: ['monitor'],
			},
		},
	},
	{
		// Google Search and Bing Search send markdown only inside
		// include.aioverview, so the toggle shows only when Include AI Overview
		// is on
		displayName: 'Include Markdown',
		name: 'includeMarkdown',
		type: 'boolean',
		default: false,
		description: 'Whether to include the AI Overview as markdown in the result',
		displayOptions: {
			show: {
				'@version': [2],
				resource: ['google', 'bing'],
				operation: ['monitor'],
				includeAiOverview: [true],
			},
		},
	},
	{
		displayName: 'Include Raw Response',
		name: 'includeRawResponse',
		type: 'boolean',
		default: false,
		description: 'Whether to include raw streaming response payload',
		displayOptions: {
			show: {
				'@version': [2],
				resource: ['chatgpt'],
				operation: ['monitor'],
			},
		},
	},
	{
		displayName: 'Include Query Fan-Out',
		name: 'includeSearchQueries',
		type: 'boolean',
		default: false,
		description: 'Whether to include the query fan-out used to generate the response',
		displayOptions: {
			show: {
				'@version': [2],
				resource: ['chatgpt'],
				operation: ['monitor'],
			},
		},
	},
	// ----------------------------------------------------------------------
	//                             country: getMany
	// ----------------------------------------------------------------------
	{
		displayName: 'Filter by Model Name or ID',
		name: 'filterByModel',
		type: 'options',
		description:
			'Choose from the list, or specify an ID using an <a href="https://docs.n8n.io/code/expressions/">expression</a>',
		typeOptions: {
			loadOptionsMethod: 'getModels',
		},
		default: '',
		displayOptions: {
			show: {
				'@version': [2],
				resource: ['country'],
				operation: ['getMany'],
			},
		},
	},
	// ----------------------------------------------------------------------
	//                              task: getStatus
	// ----------------------------------------------------------------------
	{
		displayName: 'Task ID',
		name: 'taskId',
		type: 'string',
		default: '',
		required: true,
		displayOptions: {
			show: {
				'@version': [2],
				resource: ['task'],
				operation: ['getStatus'],
			},
		},
	},
];

export const descriptions: INodeProperties[] = [...v1Descriptions, ...v2Descriptions];

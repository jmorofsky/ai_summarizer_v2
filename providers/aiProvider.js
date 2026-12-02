import CONFIG from './config.json' with { type: 'json' };
import OpenAI from 'openai';


class AI {
    constructor() {
        this.client = new OpenAI({
            apiKey: CONFIG.ai.apiKey,
            timeout: 60_000  // one minute
        });
    };

    _isObject(value) {
        return Object.prototype.toString.call(value) === '[object Object]';
    };

    async create(model, instructions, input, schema) {
        const params = {
            model,
            instructions,
            input,
            max_output_tokens: 1024
        };

        if (this._isObject(schema)) {
            params.text = {
                format: {
                    type: 'json_schema',
                    strict: true,
                    schema
                }
            };
        };

        return await this.client.responses.create(params);
    };
};


const ai = new AI();
export default ai;

const model = require("../config/gemini");

const aiIssueSuggestion = async (description) => {

    const prompt = `
You are an AI Maintenance Engineer.

Issue:

${description}

Return JSON only.

{
"title":"",
"category":"",
"priority":"",
"possibleCause":"",
"recommendation":""
}
`;

    const result = await model.generateContent(prompt);

    return result.response.text();

};

module.exports = aiIssueSuggestion;
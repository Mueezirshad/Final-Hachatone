const aiIssueSuggestion = require("../services/aiService");

const issueTriage = async (req, res) => {

    try {

        const { description } = req.body;

        const result = await aiIssueSuggestion(description);

        res.json({
            success: true,
            result,
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message,
        });

    }

};

module.exports = {
    issueTriage,
};
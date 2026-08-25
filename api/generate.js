require("dotenv").config();

const express = require("express");
const path = require("path");
const OpenAI = require("openai");

const app = express();

const PORT = 3000;


/* =========================
   OPENAI
========================= */

const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
});


/* =========================
   MIDDLEWARE
========================= */

app.use(express.json());

app.use(express.static(__dirname));


/*
   Allow browser to load
   pdf-lib from node_modules
*/

app.use(
    "/libs",
    express.static(
        path.join(
            __dirname,
            "node_modules"
        )
    )
);


/* =========================
   AI CAPTION
========================= */

app.post(
    "/api/generate-caption",
    async (req, res) => {

        try {

            const topic =
                req.body.topic;


            if (
                !topic ||
                !topic.trim()
            ) {

                return res
                    .status(400)
                    .json({
                        error:
                            "Please enter a topic."
                    });

            }


            const response =
                await client.responses.create({

                    model:
                        "gpt-5.6-luna",

                    input:
                        `Create an engaging social media caption about: ${topic}

Requirements:
- Keep it natural and engaging.
- 2 to 4 short paragraphs.
- Add suitable emojis.
- Add a clear call-to-action.
- Do not mention that AI generated it.`

                });


            res.json({

                result:
                    response.output_text

            });

        }


        catch (error) {

            console.error(error);


            res
                .status(500)
                .json({

                    error:
                        "AI generation failed. Check your API key and server."

                });

        }

    }
);


/* =========================
   START SERVER
========================= */

app.listen(
    PORT,
    () => {

        console.log(
            `VibeKit server running at http://localhost:${PORT}`
        );

    }
);
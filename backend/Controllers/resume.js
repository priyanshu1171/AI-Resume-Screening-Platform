const ResumeModel = require('../Models/resume');
const multer = require("multer");
const pdfParse = require("pdf-parse");
const path = require("path");
const { GoogleGenerativeAI } = require("@google/generative-ai");
const genAI = new GoogleGenerativeAI(
    process.env.GEMINI_API_KEY
);


exports.addResume = async (req, res) => {
    try {
        const { job_desc, user } = req.body;
        const fs = require("fs");
        const pdfPath = req.file.path;
        const dataBuffer = fs.readFileSync(pdfPath);
        const pdfData = await pdfParse(dataBuffer);
        // const pdfParse = require("pdf-parse");
        // console.log("pdfParse =", pdfParse);


        const prompt = `
            You are a resume screening assistant.
            Compare the following resume text with the provided Job Description (JD) and give a match score (0-100) and feedback.

            Resume:
            ${pdfData.text}

            Job Description:
            ${job_desc}

            Return the score and a brief explanation in this format:
            Score: XX
            Reason: ...

            `
            ;
        const model = genAI.getGenerativeModel({
            model: "gemini-2.5-flash"
        });

        const response = await model.generateContent(prompt);
        const result = response.response.text();
        console.log(result);

        const match = result.match(/Score:\s*(\d+)/);
        const score = match ? parseInt(match[1], 10) : null;

        const reasonMatch = result.match(/Reason:\s*([\s\S]*)/);
        const reason = reasonMatch ? reasonMatch[1].trim() : null;


        const newResume = new ResumeModel({
            user,
            resume_name: req.file.originalname,
            job_desc,
            score,
            feedback: reason
        });


        await newResume.save();
        fs.unlinkSync(pdfPath); // remove temp file
        res.status(200).json({ message: "Your analysis are ready", data: newResume });



    } catch (err) {
        console.log(err);
        res.status(500).json({ error: 'Server error', message: err.message });
    }
}



// exports.getAllResumesForUser = async (req, res) => {
//     try {
//         //const { user } = resumes.params;
//         const { user } = resumes.params;
//         let resumes = await ResumeModel.find({ user: user }).sort({ createAt: -1 });
//         return res.status(200).json({ message: "Your Previous History", resumes: resumes });

//     } catch (err) {
//         console.error(err);
//         return res.status(500).json({ error: 'Server error', message: err.message });
//     }
// }

exports.getAllResumesForUser = async (req, res) => {
    try {

        console.log(req.params);

        const { user } = req.params;

        let resumes = await ResumeModel.find({
            user: user
        }).sort({ createdAt: -1 });

        return res.status(200).json({
            message: "Your Previous History",
            resumes
        });

    } catch (err) {
        console.error(err);

        return res.status(500).json({
            error: "Server Error",
            message: err.message
        });
    }
}

exports.getResumeForAdmin = async (req, res) => {
    try {
        let resumes = await ResumeModel.find({}).sort({ createAt: -1 }).populate('user');
        return res.status(200).json({ message: "Fetched All History", resumes: resumes });

    } catch (err) {
        console.error(err);
        return res.status(500).json({ error: 'Server error', message: err.message });
    }
}
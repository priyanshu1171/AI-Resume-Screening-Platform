// const UserModel = require('../Models/user');

// exports.register = async (req, res) => {
//     try {
//         const { name, email, photoUrl } = req.body;
//         const userExist = await UserModel.findOne({ email: email });
//         if (!userExist) {
//             let newUser = new UserModel({ name, email, photoUrl });
//             await newUser.save();
//             return res.status(200).json({
//                 message: "USER Register Successfully",
//                 user: newUser
//             })
//         }
//         return res.status(200).json({
//             message: "Welcome Back",
//             user: userExist
//         })
//     } catch (err) {
//         console.log(err)
//         res.status(500).json({ error: 'Server error', message: err.message });
//     }
// }




const UserModel = require('../Models/user');

exports.register = async (req, res) => {
    try {

        console.log("REGISTER API HIT");
        console.log("BODY =", req.body);

        const { name, email, photoUrl } = req.body;

        const userExist = await UserModel.findOne({
            email: email
        });

        console.log("USER EXIST =", userExist);

        if (!userExist) {

            let newUser = new UserModel({
                name,
                email,
                photoUrl
            });

            console.log("NEW USER =", newUser);

            await newUser.save();

            console.log("USER SAVED");

            return res.status(200).json({
                message: "USER Register Successfully",
                user: newUser
            });
        }

        return res.status(200).json({
            message: "Welcome Back",
            user: userExist
        });

    } catch (err) {

        console.log("FULL ERROR =>");
        console.log(err);

        return res.status(500).json({
            error: err.message
        });
    }
}






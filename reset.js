const { MongoClient } = require("mongodb");
const bcrypt = require("bcrypt");

async function resetPassword() {
    const url = "mongodb://127.0.0.1:27017"; // your mongo url
    const client = new MongoClient(url);

    try {
        await client.connect();

        const db = client.db("hostelmang");

        const newPassword = "12345";
        const hashedPassword = await bcrypt.hash(newPassword, 10);

        await db.collection("admins").updateOne(
            { username: "admin1" },
            { $set: { password: hashedPassword } }
        );

        console.log("Password updated successfully");
    } catch (error) {
        console.log(error);
    } finally {
        await client.close();
    }
}

resetPassword();
import type { NextApiRequest, NextApiResponse } from "next";
import AWS from "aws-sdk";

type Data = {
  data: boolean;
  error: string;
};
AWS.config.update({ region: process.env.AWS_REGION || "ap-south-1" });

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Data>
) {
  if (req.method !== "POST") {
    return res.status(405).json({ data: false, error: "Method not allowed." });
  }

  const name = String(req.body?.name || "").trim();
  const email = String(req.body?.email || "").trim();
  const message = String(req.body?.message || "").trim();

  if (!name || !email || !message) {
    return res
      .status(400)
      .json({ data: false, error: "Name, email and message are required." });
  }

  const toAddress = process.env.CONTACT_TO_EMAIL;
  const fromAddress = process.env.SES_FROM_EMAIL;
  const accessKeyId = process.env.AWS_ACCESS_KEY_ID;
  const secretAccessKey = process.env.AWS_SECRET_ACCESS_KEY;
  const region = process.env.AWS_REGION || "ap-south-1";

  if (!toAddress || !fromAddress || !accessKeyId || !secretAccessKey) {
    return res.status(500).json({
      data: false,
      error: "Email service is not configured on the server.",
    });
  }

  const params = {
    Destination: {
      CcAddresses: [],
      ToAddresses: [toAddress],
    },
    Message: {
      Body: {
        Html: {
          Charset: "UTF-8",
          Data: `<div>
            My Name: ${name}
          </div><div>
            My Message: <b>${message}</b>
          </div><div>
            My Email: ${email}
          </div>`,
        },
      },
      Subject: {
        Charset: "UTF-8",
        Data: `New contact form message from ${name}`,
      },
    },
    Source: fromAddress,
    ReplyToAddresses: [email],
  };

  const ses = new AWS.SES({
    apiVersion: "2010-12-01",
    accessKeyId,
    secretAccessKey,
    region,
  });

  try {
    await ses.sendEmail(params).promise();
    return res.status(200).json({ data: true, error: "" });
  } catch (err) {
    console.error(err);
    return res
      .status(500)
      .json({ data: false, error: "Failed to send email. Please try again." });
  }
}

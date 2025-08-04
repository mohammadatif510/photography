<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta http-equiv="X-UA-Compatible" content="ie=edge">
    <title>Your Account Update Confirmation</title>
    <style>
        /* Global Styles */
        body {
            font-family: 'Inter', sans-serif; /* Prefer Inter if available, fallback to sans-serif */
            margin: 0;
            padding: 0;
            background-color: #0d0d1a; /* Very dark background */
            color: #e0e0e0; /* Light gray text */
            -webkit-font-smoothing: antialiased;
            -moz-osx-font-smoothing: grayscale;
        }

        /* Container for the entire email content */
        .email-container {
            max-width: 600px;
            margin: 20px auto;
            background-color: #1a1a2e; /* Slightly lighter dark background for the card */
            border-radius: 12px;
            overflow: hidden;
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5), 0 0 30px rgba(74, 222, 128, 0.3); /* Soft glow */
            border: 1px solid rgba(255, 255, 255, 0.08); /* Subtle border */
        }

        /* Header Section */
        .header {
            background: linear-gradient(90deg, #6b46c1, #ec4899); /* Purple to pink gradient */
            padding: 30px 25px;
            text-align: center;
            color: #fdfdfd;
            font-size: 28px;
            font-weight: 700;
            text-shadow: 0 0 10px #ff6ec4, 0 0 20px #7873f5; /* Glowing text */
            border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }

        /* Body Content */
        .content-body {
            padding: 30px 25px;
            line-height: 1.6;
            color: #c0c0c0; /* Muted text for readability */
        }

        .content-body h1 {
            font-size: 24px;
            color: #fdfdfd;
            margin-top: 0;
            margin-bottom: 15px;
            text-shadow: 0 0 8px #4ade80; /* Green glow for headings */
        }

        .content-body p {
            margin-bottom: 15px;
        }

        .content-body .highlight {
            color: #4ade80; /* Green highlight for important info */
            font-weight: 600;
            text-shadow: 0 0 5px rgba(74, 222, 128, 0.5);
        }

        /* Footer Section */
        .footer {
            background-color: #16162a; /* Slightly darker than body background */
            padding: 20px 25px;
            text-align: center;
            font-size: 12px;
            color: #888888;
            border-top: 1px solid rgba(255, 255, 255, 0.05);
        }

        .footer a {
            color: #7873f5; /* Purple link color */
            text-decoration: none;
            font-weight: 600;
        }

        .footer a:hover {
            text-decoration: underline;
        }

        /* Responsive Styles */
        @media only screen and (max-width: 600px) {
            .email-container {
                width: 100% !important;
                margin: 0 !important;
                border-radius: 0 !important;
            }
            .header, .content-body, .footer {
                padding: 20px 15px !important;
            }
            .header {
                font-size: 24px !important;
            }
            .content-body h1 {
                font-size: 20px !important;
            }
        }
    </style>
</head>
<body>
    <div class="email-container">
        <div class="header">
            Your Account Has Been Updated!
        </div>
        <div class="content-body">
            <h1>Dear <span class="highlight">{{ $customer->name }}</span>,</h1>
            <p>
                This is a friendly confirmation that your account details have been successfully updated. We appreciate you keeping your information current with us!
            </p>
            <p>
                Here are your updated details:
            </p>
            <ul>
                <li><strong>Name:</strong> <span class="highlight">{{ $customer->name }}</span></li>
                <li><strong>Email:</strong> <span class="highlight">{{ $customer->email }}</span></li>
             </ul>
            <p>
                If you did not make these changes, or if you have any questions regarding your account, please contact our support team immediately. We're here to ensure your experience is smooth and secure.
            </p>
            <p>
                Thank you for being a valued member of our community!
            </p>
            <p>
                With warm regards,<br>
                The [Your Company Name] Team
            </p>
        </div>
        <div class="footer">
            &copy; {{ date('Y') }} [Your Company Name]. All rights reserved. <br>
            [Your Website Link or Contact Info]
        </div>
    </div>
</body>
</html>

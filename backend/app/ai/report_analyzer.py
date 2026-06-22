
import re


def get_status(test, value):
    try:
        value = float(value)

        if test == "Hemoglobin":
            return "Normal" if 12 <= value <= 17 else "Abnormal"

        elif test == "WBC":
            return "Normal" if 4000 <= value <= 11000 else "Abnormal"

        elif test == "RBC":
            return "Normal" if 4.2 <= value <= 6.1 else "Abnormal"

        elif test == "Platelets":
            return "Normal" if 150000 <= value <= 450000 else "Abnormal"

        elif test == "Sugar":
            return "Normal" if 70 <= value <= 140 else "Abnormal"

        elif test == "Cholesterol":
            return "Normal" if value < 200 else "Abnormal"

    except:
        return "Unknown"

    return "Unknown"


def analyze_report(text):
    patterns = {
        "Hemoglobin": r"Hemoglobin[:\s]+([\d.]+)",
        "WBC": r"WBC[:\s]+([\d.]+)",
        "RBC": r"RBC[:\s]+([\d.]+)",
        "Platelets": r"Platelets[:\s]+([\d.]+)",
        "Sugar": r"Sugar[:\s]+([\d.]+)",
        "Cholesterol": r"Cholesterol[:\s]+([\d.]+)",
    }

    report = {}

    for key, pattern in patterns.items():
        match = re.search(pattern, text, re.IGNORECASE)

        if match:
            value = match.group(1)

            report[key] = {
                "value": value,
                "status": get_status(key, value)
            }
        else:
            report[key] = {
                "value": "Not Found",
                "status": "Unknown"
            }

    summary = "Report analyzed successfully."

    return {
        "values": report,
        "summary": summary
    }

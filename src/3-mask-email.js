const maskEmail = (email) => {
const trimmmed = email.trim();
const parts = trimmmed.split("@");
const local = parts[0];
const domain = parts[1];
if (local.length <= 2) {
    return trimmmed;
}
const maskedLocal = local[0] + "***";
return maskedLocal + "@" + domain;
};

console.log(maskEmail("maya.rodriguez@example.com"));
// "m***@example.com"

console.log(maskEmail("  abc@example.com"));
// "a***@example.com"

console.log(maskEmail("j@example.com"));
// "j@example.com" (too short to mask)

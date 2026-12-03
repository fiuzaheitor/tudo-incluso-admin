export const isImageUrl = (url: string) => /^(https:\/\/|\/)\S+$/.test(url.trim());
export const isEmail = (value: string) => /^\S+@\S+\.\S+$/.test(value);
export const isWholeNumber = (value: string) => /^\d+$/.test(value.trim());
export const isLinkTarget = (value: string) => /^(\/|https?:\/\/)\S*$/.test(value.trim());
export const isSpecLine = (line: string) => /^[^:]+:\s*\S/.test(line.trim());

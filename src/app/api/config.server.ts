const parsed = Number(process.env.REVALIDATE_TIME);

export const revalidateTime = Number.isFinite(parsed) ? parsed : 86400;

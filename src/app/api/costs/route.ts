export const dynamic = 'force-static';

export async function GET() {
  const data = {
    totalCost: 324.56,
    hourly: 0.045,
    daily: 1.08,
    monthly: 32.40,
    lastUpdate: new Date().toISOString(),
  };

  return Response.json(data);
}

import { prisma } from "@/lib/prisma";

// deviceId is not unique in the schema, so upsert-by-deviceId isn't possible.
export async function trackDevice(data: any) {
  const existing = await prisma.device.findFirst({
    where: { deviceId: data.deviceId },
  });

  if (existing) {
    return prisma.device.update({
      where: { id: existing.id },
      data: { ip: data.ip, lastSeen: new Date() },
    });
  }

  return prisma.device.create({ data });
}

import "server-only";
import { prisma } from "@/lib/prisma";

export async function getBuildings() {
    return prisma.building.findMany({
        orderBy: { name: "asc" },
        select: {
            id: true,
            name: true,
            _count: { select: { resources: true } },
         },
    });
}

export async function getBookings() {
    return prisma.booking.findMany({
        orderBy: { startsAt: "asc"},
        select: {
            id: true,
            startsAt: true,
            endsAt: true,
            resource: {
                select: { slug: true, name: true, building: { select: { name: true } } },
            },
        },
    });
}

export async function getResource(slug: string) {
    return prisma.resource.findUnique({
        where: { slug },
        select: {
            name: true,
            type: true,
            capacity: true,
            building: { select: { name: true } },
        },
    });
}
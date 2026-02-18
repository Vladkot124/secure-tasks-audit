import { AuditEvent } from "../models/AuditEvent";
import { canonicalJson, sha256 } from "../utils/hash";

export async function appendAuditEvent(input: {
    userId: string | null;
    action: string;
    entity: string;
    entityId: string;
    payload: any;
}) {
    const last = await AuditEvent.findOne().sort({ createdAt: -1 }).lean();
    const prevHash = last ? String(last.hash) : "GENESIS";

    const eventData = {
        userId: input.userId,
        action: input.action,
        entity: input.entity,
        entityId: input.entityId,
        payload: input.payload,
        createdAt: new Date().toISOString()
    };

    const hash = sha256(prevHash + "|" + canonicalJson(eventData));

    const doc = await AuditEvent.create({
        userId: input.userId,
        action: input.action,
        entity: input.entity,
        entityId: input.entityId,
        payload: input.payload,
        prevHash,
        hash
    });

    return doc;
}

export async function verifyAuditChain() {
    const events = await AuditEvent.find().sort({ createdAt: 1 }).lean();
    let prevHash = "GENESIS";

    for (let i = 0; i < events.length; i++) {
        const e = events[i];

        if (e.prevHash !== prevHash) {
            return { ok: false, brokenAt: i + 1, reason: "prevHash mismatch", lastGoodHash: prevHash };
        }

        const eventData = {
            userId: e.userId ?? null,
            action: e.action,
            entity: e.entity,
            entityId: e.entityId,
            payload: e.payload,
            createdAt: new Date(e.createdAt).toISOString()
        };

        const expected = sha256(prevHash + "|" + canonicalJson(eventData));

        if (expected !== e.hash) {
            return { ok: false, brokenAt: i + 1, reason: "hash mismatch", lastGoodHash: prevHash };
        }

        prevHash = e.hash;
    }

    return { ok: true, count: events.length, lastHash: prevHash };
}

export async function listAuditEvents(limit: number) {
    const rows = await AuditEvent.find().sort({ createdAt: -1 }).limit(limit).lean();
    return rows;
}

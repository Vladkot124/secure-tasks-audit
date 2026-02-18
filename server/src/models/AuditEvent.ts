import { Schema, model, InferSchemaType } from "mongoose";

const auditEventSchema = new Schema(
    {
        userId: { type: Schema.Types.ObjectId, ref: "User", default: null },
        action: { type: String, required: true },
        entity: { type: String, required: true },
        entityId: { type: String, required: true },
        payload: { type: Schema.Types.Mixed, required: true },
        prevHash: { type: String, required: true },
        hash: { type: String, required: true }
    },
    { timestamps: true }
);

auditEventSchema.index({ createdAt: 1 });

export type AuditEventDoc = InferSchemaType<typeof auditEventSchema>;
export const AuditEvent = model("AuditEvent", auditEventSchema);

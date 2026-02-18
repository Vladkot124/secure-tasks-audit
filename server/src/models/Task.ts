import { Schema, model, InferSchemaType, Types } from "mongoose";

const taskSchema = new Schema(
    {
        userId: { type: Schema.Types.ObjectId, required: true, ref: "User" },
        title: { type: String, required: true, trim: true, maxlength: 120 },
        done: { type: Boolean, required: true, default: false }
    },
    { timestamps: true }
);

export type TaskDoc = InferSchemaType<typeof taskSchema> & { _id: Types.ObjectId };
export const Task = model("Task", taskSchema);

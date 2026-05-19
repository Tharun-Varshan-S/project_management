import mongoose from 'mongoose';

const checklistSchema = new mongoose.Schema(
  {
    id: String,
    title: String,
    done: { type: Boolean, default: false }
  },
  { _id: false }
);

const attachmentSchema = new mongoose.Schema(
  {
    id: String,
    name: String,
    url: String
  },
  { _id: false }
);

const commentSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    text: String,
    createdAt: { type: Date, default: Date.now }
  },
  { _id: true }
);

const activitySchema = new mongoose.Schema(
  {
    type: String,
    message: String,
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    createdAt: { type: Date, default: Date.now }
  },
  { _id: true }
);

const taskSchema = new mongoose.Schema(
  {
    workspaceId: { type: mongoose.Schema.Types.ObjectId, ref: 'Workspace', required: true },
    projectId: { type: mongoose.Schema.Types.ObjectId, ref: 'Project', required: true },
    boardId: { type: mongoose.Schema.Types.ObjectId, ref: 'Board', required: true },
    columnId: { type: String, default: 'todo' },
    title: { type: String, required: true, trim: true },
    description: { type: String, default: '' },
    assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    priority: { type: String, enum: ['low', 'medium', 'high', 'critical'], default: 'medium' },
    status: { type: String, enum: ['todo', 'in_progress', 'review', 'completed'], default: 'todo' },
    dueDate: Date,
    labels: [{ type: String }],
    checklist: [checklistSchema],
    attachments: [attachmentSchema],
    comments: [commentSchema],
    activityLogs: [activitySchema],
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }
  },
  { timestamps: true }
);

export default mongoose.model('Task', taskSchema);

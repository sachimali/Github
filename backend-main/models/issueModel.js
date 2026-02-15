const mongoose = require("mongoose");
const { Schema } = mongoose;

const IssueSchema = new Schema({
  // Remove timestamps: true from inside here
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
  },
  status: {
    type: String,
    enum: ['open', 'closed'],
    default: 'open',
  },
  repository: {
    type: Schema.Types.ObjectId,
    ref: 'Repository',
    required: true,
  },
  // ... any other fields
}, {
  timestamps: true  // Add it here
});

const Issue = mongoose.model("Issue", IssueSchema);
module.exports = Issue;
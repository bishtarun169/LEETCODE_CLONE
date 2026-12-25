const mongoose = require('mongoose') ; 
const {Schema} = mongoose ; 


const submissionSchema = new Schema({
  userId: {
    type: Schema.Types.ObjectId,
    ref: 'user',
    required: true
  },
  problemId: {
    type: Schema.Types.ObjectId,
    ref: 'problem',
    required: true
  },
  code: {
    type: String,
    required: true
  },
  language: {
    type: String,
    required: true,
    enum: ['python', 'c', 'c++', 'java', 'c#', 'f#', 'go', 'rust', 'php', 'ruby', 'haskell', 'typescript', 'javascript', 'sql', 'bash', 'fortran', 'visual basic.net', 'kotlin', 'r', 'swift', 'cobol', 'perl', 'pascal', 'octave', 'assembly', 'lua', 'ocaml', 'common lisp', 'erlang', 'elixir', 'prolog', 'd', 'basic', 'dart', 'clojure', 'groovy', 'scala', 'objective-c', 'plain text']
  },
  status: {
    type: String,
    enum: ['pending', 'In Queue', 'Processing', 'Accepted', 'Wrong Answer', 'Time Limit Exceeded', 'Compilation Error', 'Runtime Error (SIGSEGV)', 'Runtime Error (SIGXFSZ)', 'Runtime Error (SIGFPE)', 'Runtime Error (SIGABRT)', 'Runtime Error (NZEC)', 'Runtime Error (Other)', 'Internal Error', 'Exec Format Error'],
    default: 'pending'
  },
  runtime: {
    type: Number,  // milliseconds
    default: 0
  },
  memory: {
    type: Number,  // kB
    default: 0
  },
  errorMessage: {
    type: String,
    default: ''
  },
  testCasesPassed: {
    type: Number,
    default: 0
  },
  testCasesTotal: {  // Recommended addition
    type: Number,
    default: 0
  }
}, { 
  timestamps: true
});

submissionSchema.index({userId : 1 , problemId : 1}) ; //means create indexing for userId and problemId both kept in ascending order
// here trick : a b c combination have been indexed it means a  , ab are indexed also 


const Submission = mongoose.model("submission" , submissionSchema) ; 

module.exports = Submission ; 







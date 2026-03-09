let questions = [
    {
        numb: 1,
        question: "Which isolation level allows transactions to read uncommitted changes madE by other transactions?",
        answer: "D. READ UNCOMMITTED",
        options: [
            "A. READ COMMITTED",
            "B. REPEATABLE READ ",
            "C. SERIALIZABLE",
            "D. READ UNCOMMITTEDe"
        ]
    },
    {
        numb: 2,
        question: "A transaction is said to be in a consistent state if?",
        answer: "  D. It satisfies all integrity constraints",
        options: [
            "A. It is executing ",
            "B. It has been committed ",
            "C.  It has not been rolled back ",
            "D. It satisfies all integrity constraints"
        ]
    },
    {
        numb: 3,
        question: " Which recovery mechanism records all changes made by a transaction in a log before committing it?",
        answer: "A. Undo-Redo Logging",
        options: [
            "A. Undo-Redo Logging",
            "B. Shadow Paging",
            "C. Checkpointing",
            "D. Deferred Update"
        ]
    },
    {
        numb: 4,
        question: "In the context of recovery mechanisms, what is the purpose of a checkpoint? ",
        answer: "C.  To reduce the time required for recovery",
        options: [
            "A.   To commit a transaction  ",
            "B.  To save the transaction log",
            "C.  To reduce the time required for recovery",
            "D. To release locks"
        ]
    },
    {
        numb: 5,
        question: "Which recovery mechanism uses a copy of the entire database and switches between the old and new copies during recovery  ?",
        answer: "B. Shadow Paging",
        options: [
            "A.  Undo-Redo Logging",
            "B. Shadow Paging",
            "C. Checkpointing",
            "D. Deferred Update"
        ]
    },
    
];
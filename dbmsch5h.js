let questions = [
    {
        numb: 1,
        question: ". What is the primary goal of deferred update recovery mechanisms?",
        answer: "D. Preventing cascading rollbacks",
        options: [
            "A. Deferred recovery",
            "B. Faster recovery ",
            "C. Immediate recovery",
            "D. Preventing cascading rollbacks"
        ]
    },
    {
        numb: 2,
        question: "In which recovery mechanism are changes applied directly to the database, and the corresponding log records are written after the changes are made?",
        answer: "  D. Deferred Update",
        options: [
            "A. Undo-Redo Logging ",
            "B. Shadow Paging ",
            "C.  Checkpointing ",
            "D. Deferred Update"
        ]
    },
    {
        numb: 3,
        question: " What is the main purpose of the REDO phase during recovery?",
        answer: "D. To make changes permanent",
        options: [
            "A. To undo changes made by transactions ",
            "B. To bring the database to a consistent state",
            "C. To analyze log records",
            "D. To make changes permanent"
        ]
    },
    {
        numb: 4,
        question: "Which recovery mechanism is known for its efficiency in read-intensive workloads?  ",
        answer: "C.  Shadow Paging",
        options: [
            "A.    Undo-Redo Logging   ",
            "B.  Checkpointing",
            "C.  Shadow Paging",
            "D. Deferred Update"
        ]
    },
    {
        numb: 5,
        question: "Which level of isolation ensures that no other transaction can read or modify data that a transaction is currently working on?",
        answer: "B. SERIALIZABLE",
        options: [
            "A.  READ COMMITTED",
            "B. SERIALIZABLE",
            "C. REPEATABLE READ",
            "D. READ UNCOMMITTED"
        ]
    },
    
];
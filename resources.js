// Curated Resource Database for StudyNavigator
// This provides high-quality, specific resources for common CS topics

const RESOURCE_DB = {
  // Operating Systems
  "deadlock": {
    read: [
      { title: "Deadlock in OS - GeeksforGeeks", url: "https://www.geeksforgeeks.org/introduction-of-deadlock-in-operating-system/" },
      { title: "Deadlock Detection & Prevention - GFG", url: "https://www.geeksforgeeks.org/deadlock-detection-and-prevention/" },
      { title: "Banker's Algorithm - GFG", url: "https://www.geeksforgeeks.org/bankers-algorithm-operating-system/" }
    ],
    youtube: [
      { title: "Deadlock - Neso Academy", query: "Deadlock in Operating System Neso Academy" },
      { title: "Banker's Algorithm - Gate Smashers", query: "Banker's Algorithm Gate Smashers" }
    ]
  },
  "process scheduling": {
    read: [
      { title: "Process Scheduling - GFG", url: "https://www.geeksforgeeks.org/process-scheduling-in-operating-system/" },
      { title: "FCFS, SJF, Round Robin - GFG", url: "https://www.geeksforgeeks.org/cpu-scheduling/" }
    ],
    youtube: [
      { title: "Process Scheduling - Neso Academy", query: "Process Scheduling Algorithms Neso Academy" }
    ]
  },
  "semaphores": {
    read: [
      { title: "Semaphores in OS - GFG", url: "https://www.geeksforgeeks.org/semaphores-in-operating-system/" },
      { title: "Semaphore vs Mutex - GFG", url: "https://www.geeksforgeeks.org/difference-between-semaphore-and-mutex/" }
    ],
    youtube: [
      { title: "Semaphores - Neso Academy", query: "Semaphores in Operating System Neso Academy" }
    ]
  },

  // DBMS
  "normalization": {
    read: [
      { title: "Normalization - GFG", url: "https://www.geeksforgeeks.org/database-normalization/" },
      { title: "1NF, 2NF, 3NF, BCNF - GFG", url: "https://www.geeksforgeeks.org/difference-between-1nf-2nf-3nf-and-bcnf/" }
    ],
    youtube: [
      { title: "Normalization - Gate Smashers", query: "Normalization in DBMS Gate Smashers" }
    ]
  },
  "sql": {
    read: [
      { title: "SQL Basics - W3Schools", url: "https://www.w3schools.com/sql/" },
      { title: "SQL Commands - GFG", url: "https://www.geeksforgeeks.org/sql-commands/" }
    ],
    youtube: [
      { title: "SQL Tutorial - FreeCodeCamp", query: "SQL Tutorial FreeCodeCamp" }
    ]
  },
  "transactions": {
    read: [
      { title: "ACID Properties - GFG", url: "https://www.geeksforgeeks.org/acid-properties-in-dbms/" },
      { title: "Transaction States - GFG", url: "https://www.geeksforgeeks.org/transaction-states-in-dbms/" }
    ],
    youtube: [
      { title: "Transactions - Neso Academy", query: "Transactions in DBMS Neso Academy" }
    ]
  },

  // Computer Networks
  "tcp/ip": {
    read: [
      { title: "TCP/IP Model - GFG", url: "https://www.geeksforgeeks.org/tcp-ip-model/" },
      { title: "OSI vs TCP/IP - GFG", url: "https://www.geeksforgeeks.org/difference-between-osi-model-and-tcp-ip-model/" }
    ],
    youtube: [
      { title: "TCP/IP - Neso Academy", query: "TCP IP Model Neso Academy" }
    ]
  },
  "osi model": {
    read: [
      { title: "OSI Model - GFG", url: "https://www.geeksforgeeks.org/osi-model-computer-network/" },
      { title: "7 Layers Explained - GFG", url: "https://www.geeksforgeeks.org/layers-of-osi-model/" }
    ],
    youtube: [
      { title: "OSI Model - Neso Academy", query: "OSI Model Neso Academy" }
    ]
  },
  "http": {
    read: [
      { title: "HTTP Methods - MDN", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Methods" },
      { title: "HTTP vs HTTPS - GFG", url: "https://www.geeksforgeeks.org/difference-between-http-and-https/" }
    ],
    youtube: [
      { title: "HTTP Explained - Tech With Tim", query: "HTTP Explained Tech With Tim" }
    ]
  },

  // DSA
  "arrays": {
    read: [
      { title: "Arrays - GFG", url: "https://www.geeksforgeeks.org/array-data-structure/" },
      { title: "Array Problems - LeetCode", url: "https://leetcode.com/tag/array/" }
    ],
    youtube: [
      { title: "Arrays - CodeWithHarry", query: "Arrays in Data Structure CodeWithHarry" }
    ]
  },
  "linked list": {
    read: [
      { title: "Linked List - GFG", url: "https://www.geeksforgeeks.org/data-structures/linked-list/" },
      { title: "Linked List Types - GFG", url: "https://www.geeksforgeeks.org/types-of-linked-list/" }
    ],
    youtube: [
      { title: "Linked List - CodeWithHarry", query: "Linked List Data Structure CodeWithHarry" }
    ]
  },
  "trees": {
    read: [
      { title: "Binary Trees - GFG", url: "https://www.geeksforgeeks.org/binary-tree-data-structure/" },
      { title: "Tree Traversals - GFG", url: "https://www.geeksforgeeks.org/tree-traversals-inorder-preorder-and-postorder/" }
    ],
    youtube: [
      { title: "Binary Trees - Abdul Bari", query: "Binary Tree Abdul Bari" }
    ]
  },
  "sorting": {
    read: [
      { title: "Sorting Algorithms - GFG", url: "https://www.geeksforgeeks.org/sorting-algorithms/" },
      { title: "Quick Sort - GFG", url: "https://www.geeksforgeeks.org/quick-sort/" }
    ],
    youtube: [
      { title: "Sorting Algorithms - Abdul Bari", query: "Sorting Algorithms Abdul Bari" }
    ]
  },

  // OOP / Java
  "inheritance": {
    read: [
      { title: "Inheritance in Java - GFG", url: "https://www.geeksforgeeks.org/inheritance-in-java/" },
      { title: "Types of Inheritance - GFG", url: "https://www.geeksforgeeks.org/types-of-inheritance-in-java/" }
    ],
    youtube: [
      { title: "Inheritance - Telusko", query: "Inheritance in Java Telusko" }
    ]
  },
  "polymorphism": {
    read: [
      { title: "Polymorphism in Java - GFG", url: "https://www.geeksforgeeks.org/polymorphism-in-java/" },
      { title: "Overloading vs Overriding - GFG", url: "https://www.geeksforgeeks.org/difference-between-method-overloading-and-method-overriding-in-java/" }
    ],
    youtube: [
      { title: "Polymorphism - Telusko", query: "Polymorphism in Java Telusko" }
    ]
  },
  "encapsulation": {
    read: [
      { title: "Encapsulation in Java - GFG", url: "https://www.geeksforgeeks.org/encapsulation-in-java/" },
      { title: "Data Hiding - GFG", url: "https://www.geeksforgeeks.org/data-hiding-in-java/" }
    ],
    youtube: [
      { title: "Encapsulation - Telusko", query: "Encapsulation in Java Telusko" }
    ]
  },

  // Web Development
  "html": {
    read: [
      { title: "HTML Tutorial - MDN", url: "https://developer.mozilla.org/en-US/docs/Web/HTML" },
      { title: "HTML Basics - W3Schools", url: "https://www.w3schools.com/html/" }
    ],
    youtube: [
      { title: "HTML Tutorial - FreeCodeCamp", query: "HTML Tutorial FreeCodeCamp" }
    ]
  },
  "css": {
    read: [
      { title: "CSS Tutorial - MDN", url: "https://developer.mozilla.org/en-US/docs/Web/CSS" },
      { title: "CSS Basics - W3Schools", url: "https://www.w3schools.com/css/" }
    ],
    youtube: [
      { title: "CSS Tutorial - FreeCodeCamp", query: "CSS Tutorial FreeCodeCamp" }
    ]
  },
  "javascript": {
    read: [
      { title: "JavaScript Guide - MDN", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide" },
      { title: "JS Basics - W3Schools", url: "https://www.w3schools.com/js/" }
    ],
    youtube: [
      { title: "JavaScript Tutorial - Traversy Media", query: "JavaScript Tutorial Traversy Media" }
    ]
  }
};

// Predefined Mermaid Diagrams for common topics
const DIAGRAM_DB = {
  "deadlock": `flowchart TD
    A[Process P1] -->|Holds| R1[Resource R1]
    B[Process P2] -->|Holds| R2[Resource R2]
    A -->|Waits for| R2
    B -->|Waits for| R1
    style A fill:#ff6b6b
    style B fill:#ff6b6b
    style R1 fill:#4ecdc4
    style R2 fill:#4ecdc4`,

  "process scheduling": `flowchart LR
    A[Ready Queue] -->|CPU Scheduler| B[CPU]
    B -->|Time Quantum| C[Running]
    C -->|Completed| D[Terminated]
    C -->|Interrupted| A
    style A fill:#ffe66d
    style B fill:#4ecdc4
    style C fill:#ff6b6b
    style D fill:#95e1d3`,

  "semaphores": `sequenceDiagram
    participant P1 as Process 1
    participant S as Semaphore
    participant P2 as Process 2
    P1->>S: wait(S)
    S-->>P1: Granted
    P1->>P1: Critical Section
    P1->>S: signal(S)
    S-->>P2: Granted
    P2->>P2: Critical Section
    P2->>S: signal(S)`,

  "normalization": `flowchart TD
    A[Unnormalized Data] --> B[1NF]
    B --> C[2NF]
    C --> D[3NF]
    D --> E[BCNF]
    style A fill:#ff6b6b
    style B fill:#ffe66d
    style C fill:#4ecdc4
    style D fill:#95e1d3
    style E fill:#a8e6cf`,

  "tcp/ip": `flowchart TD
    A[Application Layer] --> B[Transport Layer]
    B --> C[Internet Layer]
    C --> D[Network Access Layer]
    style A fill:#ff6b6b
    style B fill:#ffe66d
    style C fill:#4ecdc4
    style D fill:#95e1d3`,

  "osi model": `flowchart TD
    A[Application Layer] --> B[Presentation Layer]
    B --> C[Session Layer]
    C --> D[Transport Layer]
    D --> E[Network Layer]
    E --> F[Data Link Layer]
    F --> G[Physical Layer]
    style A fill:#ff6b6b
    style B fill:#ff8e72
    style C fill:#ffb347
    style D fill:#ffe66d
    style E fill:#4ecdc4
    style F fill:#95e1d3
    style G fill:#a8e6cf`,

  "linked list": `flowchart LR
    A[Head] -->|next| B[Node 1]
    B -->|next| C[Node 2]
    C -->|next| D[Node 3]
    D -->|next| E[Null]
    style A fill:#ff6b6b
    style B fill:#4ecdc4
    style C fill:#4ecdc4
    style D fill:#4ecdc4
    style E fill:#95e1d3`,

  "trees": `flowchart TD
    A[Root] --> B[Left Child]
    A --> C[Right Child]
    B --> D[Left-Left]
    B --> E[Left-Right]
    C --> F[Right-Left]
    C --> G[Right-Right]
    style A fill:#ff6b6b
    style B fill:#4ecdc4
    style C fill:#4ecdc4
    style D fill:#95e1d3
    style E fill:#95e1d3
    style F fill:#95e1d3
    style G fill:#95e1d3`,

  "inheritance": `flowchart TD
    A[Parent Class] --> B[Child Class 1]
    A --> C[Child Class 2]
    B --> D[Grandchild 1]
    C --> E[Grandchild 2]
    style A fill:#ff6b6b
    style B fill:#4ecdc4
    style C fill:#4ecdc4
    style D fill:#95e1d3
    style E fill:#95e1d3`,

  "sorting": `flowchart TD
    A[Unsorted Array] --> B[Choose Algorithm]
    B --> C[Quick Sort]
    B --> D[Merge Sort]
    B --> E[Bubble Sort]
    C --> F[Sorted Array]
    D --> F
    E --> F
    style A fill:#ff6b6b
    style B fill:#ffe66d
    style C fill:#4ecdc4
    style D fill:#4ecdc4
    style E fill:#4ecdc4
    style F fill:#95e1d3`,

  "stack": `flowchart TD
    A[Push 1] --> B[Push 2]
    B --> C[Push 3]
    C --> D[Pop 3]
    D --> E[Pop 2]
    E --> F[Pop 1]
    style A fill:#ff6b6b
    style B fill:#ffe66d
    style C fill:#4ecdc4
    style D fill:#95e1d3
    style E fill:#a8e6cf
    style F fill:#10b981`,

  "queue": `flowchart LR
    A[Enqueue 1] --> B[Enqueue 2]
    B --> C[Enqueue 3]
    C --> D[Dequeue 1]
    D --> E[Dequeue 2]
    E --> F[Dequeue 3]
    style A fill:#ff6b6b
    style B fill:#ffe66d
    style C fill:#4ecdc4
    style D fill:#95e1d3
    style E fill:#a8e6cf
    style F fill:#10b981`
};

// Function to get resources for a topic
function getResourcesForTopic(topic) {
  const lowerTopic = topic.toLowerCase();
  for (const key in RESOURCE_DB) {
    if (lowerTopic.includes(key) || key.includes(lowerTopic)) {
      return RESOURCE_DB[key];
    }
  }
  return null;
}

// Function to get diagram for a topic
function getDiagramForTopic(topic) {
  const lowerTopic = topic.toLowerCase();
  for (const key in DIAGRAM_DB) {
    if (lowerTopic.includes(key) || key.includes(lowerTopic)) {
      return DIAGRAM_DB[key];
    }
  }
  return null;
}

// Function to get reading suggestions
function getReadingSuggestions(topic) {
  const resources = getResourcesForTopic(topic);
  return resources?.read || [];
}

// Function to get YouTube suggestions
function getYouTubeSuggestions(topic) {
  const resources = getResourcesForTopic(topic);
  return resources?.youtube || [];
}

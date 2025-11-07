# User Workflow Diagrams

## Stamp Creation Workflow

```mermaid
flowchart TD
    A[User visits stamp creator] --> B{Choose template?}
    B -->|Yes| C[Browse template gallery]
    B -->|No| D[Start with blank canvas]
    C --> E[Select template]
    D --> E
    E --> F[Customize text elements]
    F --> G[Add visual elements]
    G --> H[Adjust colors and styling]
    H --> I[Preview stamp design]
    I --> J{Design complete?}
    J -->|No| F
    J -->|Yes| K[Save stamp]
    K --> L[Export options]
    L --> M[Download stamp files]
```

## PDF Editing Workflow

```mermaid
flowchart TD
    A[User uploads PDF] --> B[Document validation]
    B --> C[Display PDF viewer]
    C --> D{Choose action}
    D -->|Apply Stamp| E[Select stamp from library]
    D -->|Add Annotation| F[Choose annotation tool]
    D -->|Edit Text| G[Select text tool]
    D -->|Split/Merge| H[Choose document operation]
    E --> I[Position stamp on document]
    F --> I
    G --> I
    H --> I
    I --> J[Adjust properties]
    J --> K[Preview changes]
    K --> L{Continue editing?}
    L -->|Yes| D
    L -->|No| M[Process document]
    M --> N[Download edited PDF]
```

## User Registration and Onboarding

```mermaid
flowchart TD
    A[User visits website] --> B{Click sign up}
    B --> C[Enter email/password]
    C --> D[Email verification]
    D --> E[Complete profile]
    E --> F[Choose subscription plan]
    F --> G[Payment processing]
    G --> H[Account activated]
    H --> I[Onboarding tutorial]
    I --> J[Access dashboard]
```

## Template Gallery Interaction

```mermaid
flowchart TD
    A[User enters gallery] --> B[Browse categories]
    B --> C[Apply filters/search]
    C --> D[View template details]
    D --> E{Interested in template?}
    E -->|Yes| F[Preview template]
    E -->|No| B
    F --> G{Customize template?}
    G -->|Yes| H[Open in stamp creator]
    G -->|No| I[Add to favorites]
    H --> J[Edit and save]
    I --> K[Continue browsing]
    J --> K
    K --> L[Return to dashboard]
```

## System Architecture Overview

```mermaid
graph TB
    subgraph "Client Layer"
        A[React Frontend]
        B[Stamp Canvas - Fabric.js]
        C[PDF Viewer - PDF-lib]
    end

    subgraph "API Layer"
        D[Express API Gateway]
        E[Authentication Service]
        F[Stamp Service]
        G[PDF Processing Service]
        H[Template Service]
    end

    subgraph "Data Layer"
        I[(PostgreSQL Database)]
        J[(Redis Cache)]
        K[AWS S3 Storage]
    end

    subgraph "External Services"
        L[Email Service]
        M[Payment Gateway]
        N[CDN]
    end

    A --> D
    B --> D
    C --> D
    D --> E
    D --> F
    D --> G
    D --> H
    E --> I
    F --> I
    G --> I
    H --> I
    F --> J
    G --> J
    F --> K
    G --> K
    D --> L
    D --> M
    A --> N
```

## Data Flow for Stamp Creation

```mermaid
sequenceDiagram
    participant U as User
    participant FE as Frontend
    participant API as API Gateway
    participant S as Stamp Service
    participant DB as Database
    participant S3 as S3 Storage

    U->>FE: Opens stamp creator
    FE->>API: Request templates
    API->>S: Get templates
    S->>DB: Query templates
    DB-->>S: Return templates
    S-->>API: Template data
    API-->>FE: Templates list

    U->>FE: Design stamp
    FE->>FE: Canvas interactions

    U->>FE: Save stamp
    FE->>API: Save stamp data
    API->>S: Create stamp
    S->>DB: Insert stamp record
    S->>S3: Upload stamp image
    S3-->>S: File URL
    S->>DB: Update with URL
    DB-->>S: Confirmation
    S-->>API: Success response
    API-->>FE: Stamp saved
```

## PDF Processing Flow

```mermaid
sequenceDiagram
    participant U as User
    participant FE as Frontend
    participant API as API Gateway
    participant P as PDF Service
    participant DB as Database
    participant S3 as S3 Storage

    U->>FE: Upload PDF
    FE->>API: Upload file
    API->>P: Process upload
    P->>S3: Store original PDF
    S3-->>P: File URL
    P->>DB: Create document record
    DB-->>P: Document ID
    P-->>API: Upload complete
    API-->>FE: Document ready

    U->>FE: Apply stamp
    FE->>API: Apply stamp request
    API->>P: Process stamp application
    P->>S3: Get original PDF
    S3-->>P: PDF data
    P->>P: Apply stamp using PDF-lib
    P->>S3: Store edited PDF
    S3-->>P: New file URL
    P->>DB: Update document
    DB-->>P: Updated
    P-->>API: Processing complete
    API-->>FE: Download URL
```

## Authentication Flow

```mermaid
sequenceDiagram
    participant U as User
    participant FE as Frontend
    participant API as API Gateway
    participant A as Auth Service
    participant DB as Database
    participant E as Email Service

    U->>FE: Login attempt
    FE->>API: Login credentials
    API->>A: Authenticate user
    A->>DB: Verify credentials
    DB-->>A: User data
    A->>A: Generate JWT tokens
    A-->>API: Tokens + user info
    API-->>FE: Authentication success

    Note over FE,DB: JWT tokens stored in localStorage

    U->>FE: Access protected route
    FE->>API: Request with JWT
    API->>A: Validate token
    A-->>API: Token valid
    API->>API: Process request
```

## Error Handling Flow

```mermaid
flowchart TD
    A[User action] --> B[Request sent]
    B --> C{API Response}
    C -->|Success| D[Process response]
    C -->|Client Error 4xx| E[Display user-friendly message]
    C -->|Server Error 5xx| F[Show generic error]
    C -->|Network Error| G[Retry with exponential backoff]
    G --> H{Max retries reached?}
    H -->|No| G
    H -->|Yes| I[Show offline message]
    D --> J[Continue workflow]
    E --> J
    F --> J
    I --> J
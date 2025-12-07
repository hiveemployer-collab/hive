# CLAUDE.md - AI Assistant Guide for Hive Project

**Last Updated:** 2025-12-07
**Repository:** hiveemployer-collab/hive
**Status:** Initial Setup

---

## Table of Contents

1. [Project Overview](#project-overview)
2. [Repository Structure](#repository-structure)
3. [Technology Stack](#technology-stack)
4. [Development Workflows](#development-workflows)
5. [Code Conventions](#code-conventions)
6. [Testing Guidelines](#testing-guidelines)
7. [Git Workflow](#git-workflow)
8. [Common Tasks](#common-tasks)
9. [AI Assistant Guidelines](#ai-assistant-guidelines)
10. [Troubleshooting](#troubleshooting)

---

## Project Overview

### About Hive
*This section will be updated as the project develops.*

**Current State:** Fresh repository, initial setup phase.

### Key Goals
- [To be defined based on project requirements]

### Architecture Overview
*To be documented as architecture decisions are made.*

---

## Repository Structure

```
hive/
├── .git/                 # Git repository data
└── CLAUDE.md            # This file - AI assistant guide
```

### Expected Structure (Template)
As the project grows, the structure may look like:

```
hive/
├── src/                 # Source code
│   ├── components/      # Reusable components
│   ├── services/        # Business logic
│   ├── utils/           # Utility functions
│   └── types/           # Type definitions
├── tests/               # Test files
├── docs/                # Documentation
├── config/              # Configuration files
├── scripts/             # Build and deployment scripts
├── public/              # Static assets
└── [build output]/      # Compiled/built files
```

---

## Technology Stack

### Current Stack
*To be defined - update this section as technologies are chosen.*

### Potential Technologies
- **Frontend:** React, Vue, Angular, Svelte, etc.
- **Backend:** Node.js, Python, Go, Java, etc.
- **Database:** PostgreSQL, MongoDB, Redis, etc.
- **Build Tools:** Webpack, Vite, esbuild, etc.
- **Testing:** Jest, Vitest, Pytest, etc.

---

## Development Workflows

### Initial Setup

```bash
# Clone the repository
git clone <repository-url>
cd hive

# Install dependencies (when applicable)
# npm install
# pip install -r requirements.txt
# etc.
```

### Development Server

```bash
# Start development server (update as needed)
# npm run dev
# python manage.py runserver
# etc.
```

### Build Process

```bash
# Production build (update as needed)
# npm run build
# make build
# etc.
```

---

## Code Conventions

### General Principles

1. **Clarity over Cleverness:** Write code that is easy to understand
2. **Consistency:** Follow established patterns in the codebase
3. **Minimal Complexity:** Avoid over-engineering; solve the current problem
4. **Documentation:** Comment complex logic, not obvious code
5. **Security First:** Always validate input and handle errors appropriately

### Naming Conventions

*To be defined based on chosen technology stack.*

**General Guidelines:**
- Use descriptive, self-documenting names
- Avoid abbreviations unless widely understood
- Be consistent with casing conventions (camelCase, snake_case, PascalCase, etc.)

### File Organization

- Group related functionality together
- Keep files focused on a single responsibility
- Use index files for clean exports when appropriate
- Separate concerns (business logic, UI, data access)

### Code Style

*Update this section once linting/formatting tools are configured.*

**Suggested Tools:**
- **JavaScript/TypeScript:** ESLint, Prettier
- **Python:** Black, Pylint, mypy
- **Go:** gofmt, golint
- **Java:** Checkstyle, Google Java Format

---

## Testing Guidelines

### Testing Strategy

1. **Unit Tests:** Test individual functions and components
2. **Integration Tests:** Test how components work together
3. **E2E Tests:** Test complete user workflows
4. **Coverage Goals:** Aim for meaningful coverage, not 100%

### Test Organization

```
tests/
├── unit/           # Unit tests
├── integration/    # Integration tests
├── e2e/           # End-to-end tests
└── fixtures/      # Test data and mocks
```

### Running Tests

```bash
# Run all tests (update as needed)
# npm test
# pytest
# go test ./...

# Run specific test suite
# npm test -- unit
# pytest tests/unit

# Run with coverage
# npm test -- --coverage
# pytest --cov
```

---

## Git Workflow

### Branch Strategy

**Main Branches:**
- `main` or `master`: Production-ready code
- `develop`: Integration branch for features (if using git-flow)

**Feature Branches:**
- Format: `feature/description` or `claude/session-id`
- AI assistants use: `claude/claude-md-{session-id}`
- Create from: latest main/develop
- Merge to: main/develop via PR

### Commit Messages

**Format:**
```
<type>: <subject>

<body (optional)>

<footer (optional)>
```

**Types:**
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, etc.)
- `refactor`: Code refactoring
- `test`: Adding or updating tests
- `chore`: Maintenance tasks

**Examples:**
```
feat: Add user authentication service

Implements JWT-based authentication with refresh tokens.
Includes login, logout, and token refresh endpoints.

fix: Resolve memory leak in connection pool

The connection pool wasn't properly closing idle connections.
Added timeout mechanism to close connections after 5 minutes.
```

### Pull Request Process

1. **Create Feature Branch:** `git checkout -b feature/description`
2. **Make Changes:** Implement feature with clear commits
3. **Push Branch:** `git push -u origin feature/description`
4. **Create PR:** Include description of changes and test plan
5. **Review:** Address feedback from reviewers
6. **Merge:** Squash or merge as per project policy

---

## Common Tasks

### Adding a New Feature

1. Check if related code exists in the codebase
2. Read relevant files to understand current patterns
3. Plan the implementation (use TodoWrite for complex tasks)
4. Implement following existing conventions
5. Add tests for new functionality
6. Update documentation if needed
7. Commit and push changes

### Fixing a Bug

1. Reproduce the bug to understand the issue
2. Locate the problematic code
3. Read surrounding context to understand intent
4. Implement minimal fix without unnecessary changes
5. Add regression test if applicable
6. Commit with clear description of the fix

### Refactoring Code

1. **Only refactor when explicitly requested**
2. Ensure tests exist before refactoring
3. Make incremental changes
4. Run tests after each change
5. Don't combine refactoring with feature work

---

## AI Assistant Guidelines

### Before Making Changes

1. **Read First:** Always read files before modifying them
2. **Understand Context:** Look at related files and patterns
3. **Search Existing:** Check if similar functionality exists
4. **Plan Complex Tasks:** Use TodoWrite for multi-step tasks

### When Writing Code

1. **Match Existing Style:** Follow patterns already in the codebase
2. **Minimal Changes:** Only change what's necessary
3. **No Over-Engineering:** Avoid adding unnecessary abstraction
4. **Security Awareness:** Validate inputs, handle errors, avoid vulnerabilities
5. **No Premature Optimization:** Focus on clarity first

### What NOT to Do

❌ **Don't add features that weren't requested**
❌ **Don't refactor code unless asked**
❌ **Don't add comments to unchanged code**
❌ **Don't create helpers for one-time use**
❌ **Don't add error handling for impossible scenarios**
❌ **Don't use backwards-compatibility hacks**
❌ **Don't create new files when editing existing ones works**

### Communication

- Be concise and direct
- Focus on technical facts
- Avoid unnecessary superlatives
- Ask clarifying questions when requirements are unclear
- Report what you did, not what you're about to do

### Tool Usage

1. **Parallel Tool Calls:** Use when operations are independent
2. **Sequential Calls:** Use when operations depend on each other
3. **Prefer Specialized Tools:** Use Read/Write/Edit over bash commands
4. **Use Task Tool:** For complex searches or exploration

---

## Troubleshooting

### Common Issues

*This section will be populated as common issues are identified.*

#### Build Failures
- Check dependency versions
- Clear cache/node_modules and reinstall
- Verify environment variables

#### Test Failures
- Ensure test database is properly seeded
- Check for race conditions in async tests
- Verify mock data matches current schema

#### Git Issues
- Use `git status` to check current state
- For push failures to AI branches, ensure branch name format is correct
- For merge conflicts, read both versions before resolving

### Getting Help

- Check documentation in `/docs` directory
- Review similar code in the codebase
- Check commit history: `git log --grep="keyword"`
- Search for error messages in issues/discussions

---

## Project-Specific Notes

### Environment Variables

*Document required environment variables here.*

```bash
# Example:
# DATABASE_URL=postgresql://localhost/hive
# API_KEY=your-api-key
# NODE_ENV=development
```

### External Services

*Document any external APIs, services, or integrations.*

### Database Schema

*Link to schema documentation or migration files.*

### API Documentation

*Link to API documentation (Swagger, OpenAPI, etc.).*

---

## Maintenance

### Updating This Document

This document should be updated when:
- Major architectural decisions are made
- New technologies are added to the stack
- Development workflows change
- Common issues are identified
- New conventions are established

### Review Schedule

- Review quarterly or after major milestones
- Update technology stack section when dependencies change
- Keep examples current with actual codebase patterns

---

## Quick Reference

### Essential Commands

```bash
# Development
# [To be filled in based on project setup]

# Testing
# [To be filled in based on project setup]

# Building
# [To be filled in based on project setup]

# Deployment
# [To be filled in based on project setup]
```

### Important Files

*To be updated as project develops:*
- Configuration files
- Entry points
- Core modules
- Schema definitions

### Key Contacts

- Project Lead: [To be defined]
- Tech Lead: [To be defined]
- Repository: hiveemployer-collab/hive

---

## Appendix

### Useful Resources

- [Project Documentation](./docs) (when available)
- [Contributing Guidelines](./CONTRIBUTING.md) (when available)
- [Code of Conduct](./CODE_OF_CONDUCT.md) (when available)

### Glossary

*Define project-specific terms and abbreviations here.*

---

**Note for AI Assistants:** This is a living document. As you work on the project and discover new patterns, conventions, or important information, consider updating this file to help future AI assistants (and human developers) working on the codebase.

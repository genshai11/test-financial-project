# Firestore Schema — Freedom Compass

## Collection: `users`
| Field | Type | Description |
|-------|------|-------------|
| `uid` | string | Firebase Auth UID (doc ID) |
| `displayName` | string | Họ và tên |
| `email` | string | Email đăng nhập |
| `targetFreedomMonths` | number | Mục tiêu tự do (tháng) |
| `currency` | string | `"VND"` or `"USD"` |
| `createdAt` | string | ISO 8601 timestamp |

## Collection: `accounts`
| Field | Type | Description |
|-------|------|-------------|
| `userId` | string | Owner UID |
| `name` | string | Tên tài khoản (VD: Vietcombank) |
| `type` | string | `"cash"` / `"bank"` / `"investment"` / `"ewallet"` |
| `balance` | number | Số dư hiện tại |
| `icon` | string | Emoji icon |
| `createdAt` | string | ISO 8601 timestamp |

## Collection: `transactions`
| Field | Type | Description |
|-------|------|-------------|
| `userId` | string | Owner UID |
| `accountId` | string | Reference to account doc |
| `amount` | number | Số tiền (negative = chi tiêu) |
| `category` | string? | `"chi-phi-song"` / `"mua-thoi-gian"` / `"tro-choi-dia-vi"` / `"income"` / null |
| `bucket` | string? | `"sinhTon"` / `"huongThu"` / `"tuDo"` / null |
| `description` | string | Mô tả giao dịch |
| `date` | string | YYYY-MM-DD |
| `status` | string | `"uncategorized"` / `"categorized"` |
| `createdAt` | string | ISO 8601 timestamp |

## Collection: `budgets`
| Field | Type | Description |
|-------|------|-------------|
| `userId` | string | Owner UID |
| `month` | string | `"YYYY-MM"` format |
| `totalIncome` | number | Tổng thu nhập tháng |
| `buckets` | map | `{ sinhTon: number, huongThu: number, tuDo: number }` |
| `createdAt` | string | ISO 8601 timestamp |

## Collection: `budgetAllocations`
| Field | Type | Description |
|-------|------|-------------|
| `userId` | string | Owner UID |
| `budgetId` | string | Reference to budget doc |
| `bucket` | string | `"sinhTon"` / `"huongThu"` / `"tuDo"` |
| `category` | string | Tên danh mục |
| `allocated` | number | Ngân sách phân bổ |
| `spent` | number | Đã chi tiêu |


export enum OrderStatus {
  PENDING = 'pending',
  PROCESSING = 'processing',
  SHIPPED = 'shipped',
  DELIVERED = 'delivered',
  CANCELLED = 'cancelled',
}

export enum PaymentStatus {
  PENDING = 'pending',
  PAID = 'paid',
  FAILED = 'failed',
  REFUNDED = 'refunded'
}

export enum PaymentMethod {
  MOMO = 'Momo',
  CREDIT_CARD = 'CREDIT_CARD',
  BANK = 'BANK'
}

export enum ProductCategory {
  FOOD = 'FOOD',
  CLOTHING = 'CLOTHING',
  GROCERIES = 'GROCERIES',
  OTHERS = 'OTHERS'
}


export interface BaseEntity {
  readonly id: string,
  readonly createdAt: Date
}

export interface Customer extends BaseEntity {
  name: string,
  email: string,
  phone: string,
  address: string
}

export interface Product extends BaseEntity {
  name: string,
  sku: string,
  price: number,
  stock: number,
  category: ProductCategory,
  imageUrl: string,
  isAvailable: boolean
}

export interface OrderItem {
  readonly productId: Product['id'],
  productName: string,
  sku: string,
  quantity: number,
  unitPrice: number,
  subtotal: number
}

export interface Order extends BaseEntity {
  orderCode: string,
  customerId: Customer['id'],
  items: OrderItem[],
  status: OrderStatus,
  paymentMethod: PaymentMethod,
  paymentStatus: PaymentStatus,
  shippingFee: number,
  totalAmount: number
}

export interface ApiResponse<TData> {
  success: boolean,
  data?: TData,
  error?: {
    code: string,
    message: string
  }
}

export interface PaginateResult<TItem> {
  items: TItem[],
  total: number,
  page: number,
  limit: number,
  totalPages: number

}

export type CreateCustomer = Omit<Customer, 'id' | 'createdAt'>

export type UpdateCustomer = Partial<CreateCustomer>

export type CreateProduct = Omit<Product, 'id' | 'createdAt'>

export type UpdateProduct = Partial<CreateProduct>

export type CreateOrder = Omit<Order, 'id' | 'createdAt'>

export type UpdateOrder = Partial<CreateOrder>

export type CustomerSummary = Pick<Customer, 'id' | 'name' | 'email'>

export type ProductSummary = Pick<Product, 'id' | 'name' | 'price'>

// module quản lý đơn hàng
// order/ (customer, product, order, orderItem)
// 



// thuộc tính:
// customer : id , name , email , phone , address, createdAt
// product : id , name , sku, price , stock , category, imageUrl, isAvailable, createdAt
// order : id , customerId , items , status, paymentMethod, paymentStatus, totalAmount, createdAt
// orderItem : productId, productName, sku, quantity, unitPrice, subtotal.
// phương thức: CRUD
// 1, customer sẽ có nhiều đơn hàng
// 2, 1 đơn hàng sẽ có nhiều orderitem
// 3. 1 orderitem chỉ có 1 order
// Module được thiết kế dựa trên việc em giả định tình huống là quản lý đơn hàng cho 1 cửa hàng bán đồ tạp hóa cả trực tiếp và online:
// Cho nên các thuộc tính và phương thức sẽ được thiết kế dựa trên tình huống đó.
//Ví dụ:
// Sẽ có các phương thức thanh toán khác nhau cho đơn hàng PaymentMethod: Momo, CreditCard, Bank
// Phần thông tin khách hàng sẽ có thêm address cho việc ship hàng: address (string), shippingFee (number)
// Mỗi product sẽ có thêm category, imageUrl, isAvailable để có thể quản lý trong cửa hàng
// Thiết kế productCategory bao gồm Food, Clothing, Groceries, Others để quản lý loại mặt hàng
// Thiết kế 1 generic PaginateResult để có thể trả về kết quả dạng phân trang nếu API có hỗ trợ
// Thiết kế 1 ApiResponse để có thể trả về kết quả dạng thành công hoặc lỗi
// Thiết kế các utility type như Pick, Omit, Partial để có thể tạo ra các type mới từ các type đã có
// Việc sử dụng các generic và utility type giúp cho việc tái sử dụng code và tăng tính linh hoạt, dễ dàng thay đổi và bảo trì code
// 2 utility function Summary là thông tin tóm tắt, nếu có thể sẽ được dùng để in trên đơn hàng

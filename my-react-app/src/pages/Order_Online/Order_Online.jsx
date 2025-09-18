function OrderOnline(){
    return(
    <div class="container order-online">
    <h2>Order Online</h2>
    <form id="order-form">
    <div class="form-group">
      <label for="name">Name:</label>
      <input type="text" class="form-control" id="name" required/>
    </div>
    <div class="form-group">
      <label for="email">Email:</label>
      <input type="email" class="form-control" id="email" required/>
    </div>
    <div class="form-group">
      <label for="phone">Phone Number:</label>
      <input type="tel" class="form-control" id="phone" required/>
    </div>
    <br/>
    <h3>Select Your Order</h3>
    <div class="row">
      </div>
    <div class="form-group">
      <label for="instructions">Special Instructions:</label>
      <textarea class="form-control" id="instructions" rows="3"></textarea>
    </div>
    <button type="submit" class="btn btn-primary">Place Order</button>
  </form>
</div>
    );
};
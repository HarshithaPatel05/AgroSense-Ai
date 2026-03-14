export const generateInvoiceHtml = (order: any) => {
  return `
    <div style="font-family: sans-serif; padding: 40px; color: #333;">
      <div style="display: flex; justify-content: space-between; border-bottom: 2px solid #eee; padding-bottom: 20px;">
        <div>
          <h1 style="color: #16a34a; margin: 0;">AgroSense AI</h1>
          <p style="color: #666; margin: 5px 0;">Empowering Farmers through Tech</p>
        </div>
        <div style="text-align: right;">
          <h2 style="margin: 0;">INVOICE</h2>
          <p style="color: #666; margin: 5px 0;">#INV-${order.id.slice(0, 8).toUpperCase()}</p>
        </div>
      </div>
      
      <div style="margin: 40px 0; display: flex; justify-content: space-between;">
        <div>
          <h4 style="margin: 0 0 10px 0; color: #888; text-transform: uppercase; font-size: 12px;">Billed To</h4>
          <p style="margin: 0; font-weight: bold;">${order.buyer_name || 'Valued Farmer'}</p>
          <p style="margin: 5px 0; color: #666;">Phone: ${order.buyer_phone || 'N/A'}</p>
        </div>
        <div style="text-align: right;">
          <h4 style="margin: 0 0 10px 0; color: #888; text-transform: uppercase; font-size: 12px;">Date</h4>
          <p style="margin: 0; font-weight: bold;">${new Date().toLocaleDateString()}</p>
        </div>
      </div>
      
      <table style="width: 100%; border-collapse: collapse; margin: 40px 0;">
        <thead>
          <tr style="background: #f9fafb;">
            <th style="text-align: left; padding: 12px; border-bottom: 1px solid #eee;">Item Description</th>
            <th style="text-align: right; padding: 12px; border-bottom: 1px solid #eee;">Quantity</th>
            <th style="text-align: right; padding: 12px; border-bottom: 1px solid #eee;">Rate</th>
            <th style="text-align: right; padding: 12px; border-bottom: 1px solid #eee;">Total</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style="padding: 12px; border-bottom: 1px solid #eee;">${order.crop_name}</td>
            <td style="padding: 12px; border-bottom: 1px solid #eee; text-align: right;">${order.quantity}</td>
            <td style="padding: 12px; border-bottom: 1px solid #eee; text-align: right;">${order.price}</td>
            <td style="padding: 12px; border-bottom: 1px solid #eee; text-align: right; font-weight: bold;">${order.total_price}</td>
          </tr>
        </tbody>
      </table>
      
      <div style="text-align: right; margin-top: 40px;">
        <div style="display: inline-block; min-width: 200px;">
          <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
            <span style="color: #666;">Subtotal:</span>
            <span style="font-weight: bold;">${order.total_price}</span>
          </div>
          <div style="display: flex; justify-content: space-between; border-top: 2px solid #333; padding-top: 10px;">
            <span style="font-weight: bold; font-size: 18px;">Total:</span>
            <span style="font-weight: bold; font-size: 18px; color: #16a34a;">${order.total_price}</span>
          </div>
        </div>
      </div>
      
      <div style="margin-top: 100px; text-align: center; border-top: 1px solid #eee; padding-top: 20px;">
        <p style="color: #888; font-size: 12px;">This is a computer-generated invoice. No signature required.</p>
        <p style="color: #16a34a; font-weight: bold; margin-top: 10px;">Thank you for choosing AgroSense AI!</p>
      </div>
    </div>
  `;
};

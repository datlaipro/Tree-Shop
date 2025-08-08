var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
const http = require('http');
var app = express();
const cors = require('cors');

const PORT = process.env.PORT || 4000; // Hoặc bạn có thể tự set cứng: const PORT = 8080;
app.set('port', PORT);

const server = http.createServer(app);

server.listen(PORT, () => {
  console.log(`✅ Server is running at http://localhost:${PORT}`);
});

var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');
const Tree = require('./src/config/db'); // Import the Tree model
const addTree = require('./src/addTree'); // Import the addTree function
app.use(express.json()); // Middleware để đọc JSON từ React
app.use(cors({
  origin: 'http://localhost:3001', // đổi thành địa chỉ frontend nếu khác
  credentials: true, // cho phép gửi cookie nếu có dùng
}));
const deleteTree = require('./src/delTreeID'); // Import the deleteTree function
const resetTree = require('./src/resetTree'); // Import the resetTree function
const getTree = require('./src/getTree'); // Import the getTree function  
const updateTree = require('./src/updateTree'); // Import the updateTree function
const getTreeID = require('./src/getTreeID'); // Import the getTreeID function
// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'jade');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));
app.use('/api', getTree); // Đăng ký router cho API lấy danh sách cây
app.use('/api', updateTree); // Đăng ký router cho API cập nhật cây
app.use('/', indexRouter);
app.use('/api', addTree); // Đăng ký router cho API thêm cây
app.use('/users', usersRouter);
app.use('/api', resetTree); // Đăng ký router cho API reset cây
app.use('/api', deleteTree); // Đăng ký router cho API xóa cây theo ID
app.use('/api', getTreeID); // Đăng ký router cho API lấy cây theo ID
// catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});

// error handler
app.use(function(err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render('error');
});

module.exports = app;

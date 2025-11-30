// const nunjucksRender = require('gulp-nunjucks-render');

const njk = () => {
  return (
    $.gulp
      .src($.path.njk.src)
      .pipe(
        $.gp.plumber({
          errorHandler: $.gp.notify.onError((error) => ({
            title: "Nunjucks",
            message: error.message,
          })),
        }),
      )
      .pipe(
        $.gp.nunjucksRender({
          path: [$.path.dev],
        }),
      )
      // .pipe($.gp.nunjucks.nunjucksCompile($.app.njk.data))
      .pipe(
        $.gp.htmlBeautify({
          indent_size: 2,
          preserve_newlines: false,
        }),
      )
      // .pipe($.gp.webpHtml()) // Розблокувати при застосуваннні WEBP
      .pipe($.gulp.dest($.path.njk.dest))
      .pipe($.browserSync.stream())
  );
};

module.exports = njk;

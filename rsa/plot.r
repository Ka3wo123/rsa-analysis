setwd("~/NodeProjects/Kajetan_Nowak_RSA")

library(ggplot2)
df <- read.csv("factorization_results.csv")
df

plot(df$bits, df$time_ms , col='red',
     xlab='Key size (bits)', ylab='Factorization time (ms)',
     main='RSA factorization using Pollard Rho algorithm')

fit_linear <- lm(df$time_ms ~ poly(df$bits, 1))
lines(df$bits, predict(fit_linear, df), col='blue', lwd=2)

fit_power <- nls(time_ms ~ a * bits^b, data=df, start=list(a=1, b=2), control = nls.control(maxiter = 500))
lines(df$bits, predict(fit_power, df), col='green', lwd=2)

legend('topleft', legend=c('Linear fit', 'Power fit'), col=c('blue', 'green'), lty=1, lwd=2)

SS_res_power <- sum(resid(fit_power)^2)
SS_tot <- sum((df$time_ms - mean(df$time_ms))^2)
R_squared_power <- 1 - (SS_res_power / SS_tot)
print(R_squared_power)
summary(fit_linear)$r.squared

calculate_rmse <- function(actual, predicted) {
  sqrt(mean((actual - predicted)^2))
}

pred_power <- predict(fit_power, df)
rmse_power <- calculate_rmse(df$time_ms, pred_power)
print(paste("RMSE power:", rmse_power))

pred_linear <- predict(fit_linear, df)
rmse_linear <- calculate_rmse(df$time_ms, pred_linear)
print(paste("RMSE linear:", rmse_linear))

new_bits <- data.frame(bits = c(96, 128, 256, 1024, 2048))

fit_exp <- lm(log(time_ms) ~ bits, data = df)
pred_log <- predict(fit_exp, new_bits)
pred_time_ms <- exp(pred_log)

new_bits$time_ms    <- pred_time_ms

print(new_bits)

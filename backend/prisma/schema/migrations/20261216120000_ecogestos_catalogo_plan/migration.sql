-- CreateTable
CREATE TABLE `ecogestos_gestos` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `codigo` VARCHAR(20) NOT NULL,
    `nombre` VARCHAR(200) NOT NULL,
    `resumen` TEXT NOT NULL,
    `categoria` VARCHAR(80) NOT NULL,
    `subcategoria` VARCHAR(120) NOT NULL,
    `perfiles` VARCHAR(255) NOT NULL,
    `dificultad` VARCHAR(20) NOT NULL,
    `coste` VARCHAR(20) NOT NULL,
    `impacto_texto` TEXT NOT NULL,
    `impacto_min_kg` DOUBLE NULL,
    `impacto_max_kg` DOUBLE NULL,
    `periodo` VARCHAR(20) NOT NULL,
    `pasos` JSON NOT NULL,
    `evidencia` TEXT NOT NULL,
    `fuente` VARCHAR(255) NOT NULL,
    `icono` VARCHAR(60) NOT NULL,

    UNIQUE INDEX `ecogestos_gestos_codigo_key`(`codigo`),
    INDEX `ecogestos_gestos_categoria_idx`(`categoria`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `ecogestos_plan_items` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `user_id` VARCHAR(191) NOT NULL,
    `gesto_id` INTEGER NOT NULL,
    `estado` VARCHAR(20) NOT NULL DEFAULT 'pendiente',
    `creado_en` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `ecogestos_plan_items_user_id_gesto_id_key`(`user_id`, `gesto_id`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `ecogestos_plan_items` ADD CONSTRAINT `ecogestos_plan_items_user_id_fkey` FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `ecogestos_plan_items` ADD CONSTRAINT `ecogestos_plan_items_gesto_id_fkey` FOREIGN KEY (`gesto_id`) REFERENCES `ecogestos_gestos`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;


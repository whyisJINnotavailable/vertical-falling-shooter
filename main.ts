namespace SpriteKind {
    export const ammoPackKind = SpriteKind.create()
    export const PowerUp = SpriteKind.create()
    export const flagKind = SpriteKind.create()
    export const Sign = SpriteKind.create()
    export const powerUpPackKind = SpriteKind.create()
}
/**
 * change this
 */
sprites.onOverlap(SpriteKind.Projectile, SpriteKind.Food, function (sprite, otherSprite) {
    otherSprite.destroy()
    info.changeScoreBy(10)
})
controller.B.onEvent(ControllerButtonEvent.Pressed, function () {
    if (bulletCount != 0) {
        bullet = sprites.createProjectileFromSprite(assets.image`Bullet`, mainCharacter, 0, 200)
        bulletCount += -1
        bulletBar.value = bulletCount
        scene.cameraShake(4, 100)
    } else {
        bulletWarningSign = sprites.create(assets.image`warningSign`, SpriteKind.Sign)
        bulletWarningSign.setPosition(mainCharacter.x, mainCharacter.y - 20)
        pause(100)
        sprites.destroy(bulletWarningSign)
    }
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.powerUpPackKind, function (sprite, otherSprite) {
    otherSprite.destroy()
    info.changeScoreBy(50)
})
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    if (mainCharacter.isHittingTile(CollisionDirection.Bottom)) {
        jumpCount = 0
    }
    if (jumpCount < 2) {
        mainCharacter.vy = -120
        jumpCount += 1
    }
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`Exit`, function (sprite, location) {
    game.over(true)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.ammoPackKind, function (sprite, otherSprite) {
    otherSprite.destroy()
    bulletCount = 10
    bulletBar.value = bulletCount
})
sprites.onOverlap(SpriteKind.Projectile, SpriteKind.Enemy, function (sprite, otherSprite) {
    sprites.destroy(otherSprite, effects.spray, 100)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (sprite, otherSprite) {
    if (canBeHit) {
        canBeHit = false
        info.changeLifeBy(-1)
        lifeBar.value = info.life()
        sprite.vy = -100
        sprite.startEffect(effects.spray, 300)
        scene.cameraShake(4, 100)
        if (info.life() == 0) {
            game.over(false)
        } else {
            pause(800)
            canBeHit = true
        }
    }
})
let jumpCount = 0
let bulletWarningSign: Sprite = null
let bullet: Sprite = null
let winningFlag: Sprite = null
let powerUpPack: Sprite = null
let ammoPack: Sprite = null
let gem: Sprite = null
let enemy: Sprite = null
let bulletBar: StatusBarSprite = null
let lifeBar: StatusBarSprite = null
let mainCharacter: Sprite = null
let bulletCount = 0
let canBeHit = false
canBeHit = true
bulletCount = 10
scene.setBackgroundColor(15)
tiles.setCurrentTilemap(tilemap`level1`)
info.setLife(3)
info.setScore(0)
mainCharacter = sprites.create(assets.image`Player`, SpriteKind.Player)
tiles.placeOnTile(mainCharacter, tiles.getTileLocation(7, 2))
mainCharacter.ay = 300
controller.moveSprite(mainCharacter, 90, 0)
scene.cameraFollowSprite(mainCharacter)
lifeBar = statusbars.create(20, 4, StatusBarKind.Health)
lifeBar.max = 3
lifeBar.value = 3
lifeBar.setColor(2, 1)
lifeBar.attachToSprite(mainCharacter, 5, 0)
bulletBar = statusbars.create(20, 4, StatusBarKind.Energy)
bulletBar.max = 10
bulletBar.value = 10
bulletBar.setColor(9, 0)
bulletBar.attachToSprite(mainCharacter)
let enemyLocations = tiles.getTilesByType(assets.tile`EnemySpawn`)
for (let value of enemyLocations) {
    enemy = sprites.create(assets.image`Enemy`, SpriteKind.Enemy)
    tiles.placeOnTile(enemy, value)
    tiles.setTileAt(value, assets.tile`transparency16`)
}
let gemLocations = tiles.getTilesByType(assets.tile`GemSpawn`)
for (let value2 of gemLocations) {
    gem = sprites.create(assets.image`diamond`, SpriteKind.Food)
    tiles.placeOnTile(gem, value2)
    tiles.setTileAt(value2, assets.tile`transparency16`)
}
let ammoPackLocations = tiles.getTilesByType(assets.tile`myTile1`)
for (let value3 of ammoPackLocations) {
    ammoPack = sprites.create(assets.image`ammoPack`, SpriteKind.ammoPackKind)
    tiles.placeOnTile(ammoPack, value3)
    tiles.setTileAt(value3, assets.tile`transparency16`)
}
let powerUpPackLocations = tiles.getTilesByType(assets.tile`myTile2`)
for (let value4 of powerUpPackLocations) {
    powerUpPack = sprites.create(assets.image`powerUpPack`, SpriteKind.powerUpPackKind)
    tiles.placeOnTile(powerUpPack, value4)
    tiles.setTileAt(value4, assets.tile`transparency16`)
}
let winningFlagLocations = tiles.getTilesByType(assets.tile`Exit`)
for (let value5 of winningFlagLocations) {
    winningFlag = sprites.create(assets.image`flag`, SpriteKind.flagKind)
    tiles.placeOnTile(winningFlag, value5)
    tiles.setTileAt(value5, assets.tile`transparency16`)
}

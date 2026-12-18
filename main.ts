player.onChat("chicken", function () {
    for (let index = 0; index < 1000; index++) {
        mobs.spawn(CHICKEN, pos(0, 10, 0))
    }
})

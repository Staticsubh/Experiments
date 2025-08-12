package com.designpatterns.strategy.ducks;
import com.designpatterns.strategy.abstractduck.Duck;
import com.designpatterns.strategy.duckBehaviour.flyingBehaviour.FlyWithWings;
import com.designpatterns.strategy.duckBehaviour.quackingBehaviour.Quack;

public class MallardDuck extends Duck {
    public void display() {
        System.out.println("Displaying mallard duck");
    };
    public MallardDuck() {
        flyBehaviour = new FlyWithWings();
        quackBehaviour = new Quack();
    }
}

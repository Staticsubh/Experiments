package com.designpatterns.strategy.abstractduck;

import com.designpatterns.strategy.duckBehaviour.FlyBehaviour;
import com.designpatterns.strategy.duckBehaviour.QuackBehaviour;

public abstract class Duck {
    public FlyBehaviour flyBehaviour;
    public QuackBehaviour quackBehaviour;

    public void display() {
        System.out.println("Displaying duck");
    };
    public void performFly() {
        flyBehaviour.fly();
    };
    public void performQuack() {
        quackBehaviour.quack();
    };
}
